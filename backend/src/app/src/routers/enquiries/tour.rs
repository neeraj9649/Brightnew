use std::time::Duration;

use actix_web::{web, HttpRequest, HttpResponse};

mod session;
use chrono::{DateTime, FixedOffset, NaiveDate, Utc};
use futures_util::{stream, StreamExt};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use sqlx::{types::Json, PgConnection, PgPool};
use uuid::Uuid;

use auth::api::utils::{
    otp::is_valid_otp_format,
    phone::{is_valid_phone, normalize_phone},
};
use base::{
    constants::PASSWORD_HASH_SECRET,
    error::{internal, ApiError, ApiResponse},
    rate_limit::LIMITER,
};

const OFFICE_EMAIL: &str = "info@brightwingstravel.com";
const SITE: &str = "https://brightwingstravel.com";
const MAX_ATTEMPTS: i32 = 5;
const NOTIFICATION_ATTEMPTS: i32 = 3;
const HOUR: Duration = Duration::from_secs(3600);

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "snake_case")]
enum Destination {
    Dubai,
    Thailand,
    Rajasthan,
    // Keep the legacy slug serializable so in-flight OTP draft hashes still match.
    Jaipur,
}

impl Destination {
    fn title(&self) -> &'static str {
        match self {
            Self::Dubai => "Dubai",
            Self::Thailand => "Thailand",
            Self::Rajasthan | Self::Jaipur => "Rajasthan",
        }
    }
}

#[derive(Deserialize, Serialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
enum Target {
    Destination {
        destination: Destination,
    },
    TripPlan {
        destination: Destination,
        email: String,
        message: String,
    },
    Tour {
        tour_id: Uuid,
        email: String,
        date: Option<NaiveDate>,
        travellers: String,
        // Preserve the serialized field for OTP hashes created by older clients.
        #[serde(default, rename = "whatsapp_opt_in")]
        _legacy_whatsapp_opt_in: bool,
    },
    Service {
        service_slug: String,
        email: String,
        date: Option<NaiveDate>,
        travellers: String,
        // Preserve the serialized field for OTP hashes created by older clients.
        #[serde(default, rename = "whatsapp_opt_in")]
        _legacy_whatsapp_opt_in: bool,
    },
}

impl Target {
    fn session_key(&self) -> String {
        match self {
            Self::Destination { destination } => format!("destination:{}", destination.title().to_ascii_lowercase()),
            Self::Tour { tour_id, .. } => format!("tour:{tour_id}"),
            Self::Service { service_slug, .. } => format!("service:{service_slug}"),
            Self::TripPlan { .. } => "trip-plan:website".into(),
        }
    }
}

#[derive(Deserialize, Serialize)]
struct Draft {
    name: String,
    phone: String,
    target: Target,
}

#[derive(Deserialize)]
struct Verification {
    draft: Draft,
    code: String,
    #[serde(default)]
    whatsapp_opt_in: bool,
}

struct Trip {
    label: String,
    url: String,
    tour_id: Option<Uuid>,
    details: String,
}

fn traveller_group(value: &str) -> Result<&'static str, ApiError> {
    match value {
        "1" => Ok("1 traveller"),
        "2" => Ok("2 travellers"),
        "3–5" | "3-5" => Ok("3–5 travellers"),
        "6+" => Ok("6 or more travellers"),
        _ => Err(ApiError::new("Please select a valid group size", 400)),
    }
}

impl Draft {
    fn validate(mut self) -> Result<Self, ApiError> {
        self.name = self.name.trim().to_owned();
        if self.name.is_empty()
            || self.name.chars().count() > 100
            || self.name.chars().any(char::is_control)
        {
            return Err(ApiError::new(
                "Please enter your name (up to 100 characters)",
                400,
            ));
        }

        let phone = normalize_phone(&self.phone);
        if self.phone.len() > 30
            || !is_valid_phone(&self.phone)
            || (!phone.starts_with('+') && phone.len() != 10)
        {
            return Err(ApiError::new(
                "Enter a valid phone number with its country code",
                400,
            ));
        }
        self.phone = shared::twilio::to_e164(&phone);

        if let Target::TripPlan { email, message, .. } = &mut self.target {
            *email = email.trim().to_lowercase();
            if email.len() > 200 || email.chars().any(char::is_control)
                || (!email.is_empty() && !super::plausible_email(email))
            {
                return Err(ApiError::new("Please enter a valid email address", 400));
            }
            *message = message.trim().to_owned();
            if message.is_empty() || message.chars().count() > 5000 {
                return Err(ApiError::new("Enter trip details of up to 5,000 characters", 400));
            }
        }

        if let Target::Tour {
            email, travellers, ..
        }
        | Target::Service {
            email, travellers, ..
        } = &mut self.target
        {
            *email = email.trim().to_lowercase();
            if email.len() > 200
                || email.chars().any(char::is_control)
                || !super::plausible_email(email)
            {
                return Err(ApiError::new("Please enter a valid email address", 400));
            }
            traveller_group(travellers)?;
        }
        Ok(self)
    }

    fn trip_preferences(&self) -> (&str, String, &'static str) {
        match &self.target {
            Target::TripPlan { email, .. } => (email, "Not specified".into(), "Not specified"),
            Target::Destination { .. } => ("", "Not specified".into(), "Not specified"),
            Target::Tour {
                email,
                date,
                travellers,
                ..
            }
            | Target::Service {
                email,
                date,
                travellers,
                ..
            } => (
                email,
                date.map(|date| date.format("%d %b %Y").to_string())
                    .unwrap_or_else(|| "Not specified".into()),
                traveller_group(travellers).expect("validated tour draft"),
            ),
        }
    }
}

async fn resolve_trip(conn: &mut PgConnection, target: &Target) -> Result<Trip, ApiError> {
    match target {
        Target::Destination { destination } => {
            let title = destination.title();
            Ok(Trip {
                label: title.into(),
                url: format!("{SITE}/{}", title.to_ascii_lowercase()),
                tour_id: None,
                details: format!("Destination: {title}"),
            })
        }
        Target::TripPlan { destination, message, .. } => Ok(Trip {
            label: destination.title().into(),
            url: format!("{SITE}/enquiry"),
            tour_id: None,
            details: message.clone(),
        }),
        Target::Service { service_slug, .. } => {
            let title: Option<String> = sqlx::query_scalar(
                "SELECT content->>'title' FROM website_services WHERE slug = $1 AND is_published",
            )
            .bind(service_slug)
            .fetch_optional(conn)
            .await?;
            let title =
                title.ok_or_else(|| ApiError::new("This service is no longer available", 404))?;
            Ok(Trip {
                details: format!("Service: {title}"),
                label: title,
                url: format!("{SITE}/services/{service_slug}"),
                tour_id: None,
            })
        }
        Target::Tour { tour_id, .. } => {
            let row: Option<(String, String, String, String)> = sqlx::query_as(
                "SELECT COALESCE(NULLIF(TRIM(headline), ''), title), location, package_type, duration
                 FROM tours WHERE id = $1 AND is_published AND package_type IS NOT NULL",
            )
            .bind(tour_id)
            .fetch_optional(conn)
            .await?;
            let (title, location, kind, duration) =
                row.ok_or_else(|| ApiError::new("This tour is no longer available", 404))?;
            let label = if location.trim().is_empty() {
                title.clone()
            } else {
                format!("{title} ({location})")
            };
            let kind = if kind == "holiday" {
                "Holiday package"
            } else {
                "Individual package"
            };
            let mut details = format!("Tour: {label}\nTour ID: {tour_id}\nPackage type: {kind}");
            if !duration.trim().is_empty() {
                details.push_str(&format!("\nDuration: {duration}"));
            }
            Ok(Trip {
                label,
                url: format!("{SITE}/packages/{tour_id}"),
                tour_id: Some(*tour_id),
                details,
            })
        }
    }
}

fn digest(domain: &[u8], values: &[&[u8]]) -> String {
    let mut hash = Sha256::new();
    for value in std::iter::once(domain).chain(values.iter().copied()) {
        hash.update(value);
        hash.update([0]);
    }
    hash.update(PASSWORD_HASH_SECRET.as_bytes());
    hex::encode(hash.finalize())
}

fn code_hash(id: Uuid, draft: &Draft, code: &str) -> Result<String, ApiError> {
    let draft = serde_json::to_vec(draft).map_err(internal)?;
    Ok(digest(
        b"tour-enquiry-code",
        &[id.as_bytes(), &draft, code.as_bytes()],
    ))
}

async fn lock_phone(conn: &mut PgConnection, phone_key: &str) -> Result<(), sqlx::Error> {
    sqlx::query("SELECT pg_advisory_xact_lock(hashtextextended($1, 0))")
        .bind(phone_key)
        .execute(conn)
        .await?;
    Ok(())
}

async fn request_code(
    pool: web::Data<PgPool>,
    req: HttpRequest,
    body: web::Json<Draft>,
) -> Result<ApiResponse<Value>, ApiError> {
    let draft = body.into_inner().validate()?;
    let ip = req
        .connection_info()
        .realip_remote_addr()
        .unwrap_or("unknown")
        .to_owned();
    LIMITER.hit(&format!("tour-enquiry-otp:{ip}"), 15, HOUR)?;

    let id = Uuid::new_v4();
    let hash = code_hash(id, &draft, "")?;
    let phone_key = digest(b"tour-enquiry-phone", &[draft.phone.as_bytes()]);
    let draft_data = serde_json::to_vec(&draft).map_err(internal)?;
    let draft_key = digest(b"tour-enquiry-draft", &[&draft_data]);
    let mut tx = pool.begin().await?;
    if !matches!(draft.target, Target::Destination { .. }) {
        resolve_trip(&mut tx, &draft.target).await?;
    }
    lock_phone(&mut tx, &phone_key).await?;
    let (count, cooling_down): (i64, bool) = sqlx::query_as(
        "SELECT COUNT(*), COALESCE(MAX(created_at) > NOW() - INTERVAL '1 minute', FALSE)
         FROM tour_enquiry_challenges WHERE phone_key = $1 AND created_at > NOW() - INTERVAL '1 hour'",
    )
    .bind(&phone_key)
    .fetch_one(&mut *tx)
    .await?;
    if count >= 5 || cooling_down {
        return Err(ApiError::new(
            "Please wait before requesting another code",
            429,
        ));
    }
    sqlx::query(
        "INSERT INTO tour_enquiry_challenges (id, phone_key, code_hash, draft_key) VALUES ($1, $2, $3, $4)",
    )
    .bind(id)
    .bind(phone_key)
    .bind(hash)
    .bind(draft_key)
    .execute(&mut *tx)
    .await?;
    tx.commit().await?;

    let sid = shared::twilio::send_enquiry_code(&draft.phone)
        .await
        .map_err(|error| {
            log::warn!("Tour enquiry verification {id}: Twilio could not send the SMS: {error}");
            ApiError::new(
                "We couldn’t send the SMS code. Check the number and try again in a minute.",
                503,
            )
        })?;
    sqlx::query(
        "UPDATE tour_enquiry_challenges SET sent = TRUE, sms_verification_sid = $2 WHERE id = $1",
    )
    .bind(id)
    .bind(sid)
    .execute(pool.get_ref())
    .await?;
    Ok(ApiResponse(
        json!({ "challenge_id": id, "resend_after": 60 }),
    ))
}

async fn verify_code(
    pool: web::Data<PgPool>,
    req: HttpRequest,
    challenge_id: web::Path<Uuid>,
    body: web::Json<Verification>,
) -> Result<HttpResponse, ApiError> {
    let Verification { draft, code, whatsapp_opt_in } = body.into_inner();
    let draft = draft.validate()?;
    let whatsapp_opt_in = whatsapp_opt_in && !matches!(&draft.target, Target::TripPlan { .. });
    let invalid = || {
        ApiError::new(
            "That code is incorrect or has expired. You can request a new code.",
            400,
        )
    };
    if !is_valid_otp_format(&code) {
        return Err(invalid());
    }
    let ip = req
        .connection_info()
        .realip_remote_addr()
        .unwrap_or("unknown")
        .to_owned();
    LIMITER.hit(&format!("tour-enquiry-verify:{ip}"), 75, HOUR)?;

    let mut tx = pool.begin().await?;
    let challenge: Option<(String, i32, Option<Uuid>, String, Option<String>, Option<String>)> = sqlx::query_as(
        "SELECT code_hash, attempts, enquiry_id, phone_key, draft_key, sms_verification_sid FROM tour_enquiry_challenges
         WHERE id = $1 AND sent AND expires_at > NOW() FOR UPDATE",
    )
    .bind(*challenge_id)
    .fetch_optional(&mut *tx)
    .await?;
    let (expected, attempts, existing_enquiry, phone_key, draft_key, sms_sid) =
        challenge.ok_or_else(invalid)?;
    if attempts >= MAX_ATTEMPTS {
        return Err(ApiError::new(
            "Too many incorrect attempts. Please request a new code.",
            429,
        ));
    }
    let submitted_hash = code_hash(*challenge_id, &draft, &code)?;
    let approved = if let Some(sid) = sms_sid.filter(|_| existing_enquiry.is_none()) {
        if code_hash(*challenge_id, &draft, "")? == expected {
            shared::twilio::check_enquiry_code(&sid, &code)
                .await
                .map_err(|error| {
                    log::warn!(
                        "Enquiry verification {}: SMS check failed: {error}",
                        *challenge_id
                    );
                    ApiError::new("We couldn’t check your SMS code. Please try again.", 503)
                })?
        } else {
            false
        }
    } else {
        submitted_hash == expected
    };
    if !approved {
        sqlx::query("UPDATE tour_enquiry_challenges SET attempts = attempts + 1 WHERE id = $1 AND enquiry_id IS NULL")
            .bind(*challenge_id)
            .execute(&mut *tx)
            .await?;
        tx.commit().await?;
        return Err(invalid());
    }
    if let Some(id) = existing_enquiry {
        if whatsapp_opt_in {
            queue_greeting(&mut tx, id, &draft.phone).await?;
        }
        let response = session::verified_response(&req, &mut tx, &draft.phone, id).await?;
        tx.commit().await?;
        return Ok(response);
    }

    // Different codes for the same draft can still be valid after a resend.
    lock_phone(&mut tx, &phone_key).await?;
    let duplicate: Option<Uuid> = sqlx::query_scalar(
        "SELECT c.enquiry_id FROM tour_enquiry_challenges c
         JOIN enquiries e ON e.id = c.enquiry_id
         WHERE c.draft_key = $1 AND c.expires_at > NOW() AND e.created_at > NOW() - INTERVAL '10 minutes'
         ORDER BY c.expires_at DESC LIMIT 1",
    )
    .bind(draft_key)
    .fetch_optional(&mut *tx)
    .await?;
    if let Some(id) = duplicate {
        if whatsapp_opt_in {
            queue_greeting(&mut tx, id, &draft.phone).await?;
        }
        link_enquiry(&mut tx, *challenge_id, id, &submitted_hash).await?;
        let response = session::verified_response(&req, &mut tx, &draft.phone, id).await?;
        tx.commit().await?;
        return Ok(response);
    }

    let id = save_enquiry(&mut tx, &draft, &ip, whatsapp_opt_in).await?;
    link_enquiry(&mut tx, *challenge_id, id, &submitted_hash).await?;
    let response = session::verified_response(&req, &mut tx, &draft.phone, id).await?;
    tx.commit().await?;
    Ok(response)
}

#[derive(Deserialize)]
struct SessionSubmission {
    draft: Draft,
    #[serde(default)]
    whatsapp_opt_in: bool,
}

async fn submit_with_session(
    pool: web::Data<PgPool>,
    req: HttpRequest,
    body: web::Json<SessionSubmission>,
) -> Result<HttpResponse, ApiError> {
    let SessionSubmission { draft, whatsapp_opt_in } = body.into_inner();
    let draft = draft.validate()?;
    let ip = req.connection_info().realip_remote_addr().unwrap_or("unknown").to_owned();
    LIMITER.hit(&format!("website-enquiry-session:{ip}"), 30, HOUR)?;
    let phone_key = digest(b"tour-enquiry-phone", &[draft.phone.as_bytes()]);
    let mut tx = pool.begin().await?;
    lock_phone(&mut tx, &phone_key).await?;
    let existing = session::submission_receipt(&req, &mut tx, &draft.phone, &draft.target.session_key()).await?;
    let id = if let Some(id) = existing {
        id
    } else {
        LIMITER.hit(&format!("website-enquiry-session-phone:{phone_key}"), 12, HOUR)?;
        let whatsapp_opt_in = whatsapp_opt_in && !matches!(&draft.target, Target::TripPlan { .. });
        save_enquiry(&mut tx, &draft, &ip, whatsapp_opt_in).await?
    };
    let response = session::verified_response(&req, &mut tx, &draft.phone, id).await?;
    tx.commit().await?;
    Ok(response)
}

async fn save_enquiry(
    conn: &mut PgConnection,
    draft: &Draft,
    ip: &str,
    whatsapp_opt_in: bool,
) -> Result<Uuid, ApiError> {
    let trip = resolve_trip(conn, &draft.target).await?;
    let (email, date, travellers) = draft.trip_preferences();
    let (source, subject) = match &draft.target {
        Target::TripPlan { .. } => ("trip-plan", "Trip enquiry"),
        Target::Tour { .. } => ("tour", "Tour enquiry"),
        Target::Destination { .. } => ("destination", "Destination enquiry"),
        Target::Service { .. } => ("website-service", "Service enquiry"),
    };
    let message = if source == "trip-plan" {
        trip.details
    } else {
        format!(
            "{}\nPage: {}\nPreferred travel date: {date}\nTravellers: {travellers}",
            trip.details, trip.url,
        )
    };
    let notification = Notice {
        label: trip.label,
        date,
        travellers: travellers.into(),
    };
    let id: Uuid = sqlx::query_scalar(
        "INSERT INTO enquiries (name, email, phone, message, source, ip_address, subject, tour_id, whatsapp_greeting_to, page_url,
                                 tour_notification, tour_notification_due_at, whatsapp_greeting_check_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::text, $10, $11, NOW(),
                 CASE WHEN $9::text IS NOT NULL THEN NOW() END) RETURNING id",
    )
    .bind(&draft.name)
    .bind(email)
    .bind(&draft.phone)
    .bind(&message)
    .bind(source)
    .bind(ip.chars().take(64).collect::<String>())
    .bind(subject)
    .bind(trip.tour_id)
    .bind(whatsapp_opt_in.then_some(draft.phone.as_str()))
    .bind(&trip.url)
    .bind(Json(notification))
    .fetch_one(conn)
    .await?;
    Ok(id)
}

// A verified retry can record a new opt-in without creating another office notification.
async fn queue_greeting(conn: &mut PgConnection, id: Uuid, phone: &str) -> Result<(), sqlx::Error> {
    sqlx::query(
        "UPDATE enquiries
         SET whatsapp_greeting_to = $2, whatsapp_greeting_check_at = COALESCE(whatsapp_greeting_check_at, NOW())
         WHERE id = $1 AND whatsapp_greeting_status IS NULL AND whatsapp_greeting_message_sid IS NULL",
    )
    .bind(id)
    .bind(phone)
    .execute(conn)
    .await?;
    Ok(())
}

async fn link_enquiry(
    conn: &mut PgConnection,
    challenge_id: Uuid,
    enquiry_id: Uuid,
    verified_hash: &str,
) -> Result<(), sqlx::Error> {
    sqlx::query("UPDATE tour_enquiry_challenges SET enquiry_id = $2, code_hash = $3 WHERE id = $1")
        .bind(challenge_id)
        .bind(enquiry_id)
        .bind(verified_hash)
        .execute(conn)
        .await?;
    Ok(())
}

#[derive(Deserialize, Serialize)]
struct Notice {
    label: String,
    date: String,
    travellers: String,
}

#[derive(sqlx::FromRow)]
struct NotificationJob {
    id: Uuid,
    name: String,
    email: String,
    phone: String,
    message: String,
    subject: String,
    source: String,
    page_url: String,
    created_at: DateTime<Utc>,
    email_sent: bool,
    whatsapp_message_sid: Option<String>,
    tour_notification: Json<Notice>,
    tour_notification_attempts: i32,
    tour_notification_due_at: DateTime<Utc>,
}

pub fn spawn_notification_worker(pool: PgPool) {
    actix_web::rt::spawn(async move {
        let mut tick = actix_web::rt::time::interval(Duration::from_secs(10));
        loop {
            tick.tick().await;
            match claim_jobs(&pool).await {
                Ok(jobs) => {
                    stream::iter(jobs)
                        .for_each_concurrent(5, |job| deliver(&pool, job))
                        .await;
                }
                Err(error) => log::error!("Could not claim tour enquiry notifications: {error}"),
            }
        }
    });
}

async fn claim_jobs(pool: &PgPool) -> Result<Vec<NotificationJob>, sqlx::Error> {
    // The lease expires if a backend stops mid-send. Other workers skip claimed rows.
    sqlx::query_as(
        "WITH ready AS (
             SELECT id FROM enquiries
             WHERE tour_notification_due_at <= NOW() AND tour_notification_attempts < $1
             ORDER BY tour_notification_due_at LIMIT 5 FOR UPDATE SKIP LOCKED
         )
         UPDATE enquiries e
         SET tour_notification_due_at = clock_timestamp() + INTERVAL '5 minutes'
         FROM ready WHERE e.id = ready.id
         RETURNING e.id, e.name, e.email, e.phone, e.message, e.subject, e.source, e.page_url, e.created_at,
                   e.email_sent, e.whatsapp_message_sid, e.tour_notification, e.tour_notification_attempts,
                   e.tour_notification_due_at",
    )
    .bind(NOTIFICATION_ATTEMPTS)
    .fetch_all(pool)
    .await
}

fn trip_plan_template_fields<'a>(
    label: &'a str,
    message: &'a str,
    name: &'a str,
    phone: &'a str,
    email: &'a str,
) -> [&'a str; 13] {
    // Notes are last and can span lines, including lines that resemble a field label.
    let (details, notes) = message.split_once("\nAdditional requirements: ").unwrap_or((message, ""));
    let field = |prefix: &str| {
        details.lines().find_map(|line| line.strip_prefix(prefix))
            .map(str::trim).filter(|value| !value.is_empty()).unwrap_or("Not provided")
    };
    let children = field("Travelling with children: ");
    [
        label,
        field("Traveller type: "),
        field("Trip duration: "),
        field("Preferred travel date: "),
        field("Number of travellers: "),
        children,
        if children == "No" { "Not applicable" } else { field("Children’s ages (years): ") },
        field("Budget preference: "),
        field("Approximate trip budget: "),
        name,
        phone,
        email,
        if notes.trim().is_empty() { "Not provided" } else { notes.trim() },
    ]
}

async fn deliver(pool: &PgPool, job: NotificationJob) {
    let Notice {
        label,
        date,
        travellers,
    } = job.tour_notification.0;
    let received = job
        .created_at
        .with_timezone(&FixedOffset::east_opt(5 * 3600 + 30 * 60).expect("valid IST offset"))
        .format("%d %b %Y, %I:%M %p IST");
    let whatsapp_label = format!("{label} | {}", job.page_url);
    let subject = format!("Bright Wings {} - {label}", job.subject);
    let email_label = if job.email.is_empty() {
        "Not provided"
    } else {
        &job.email
    };
    let text = format!(
        "BRIGHT WINGS TRAVEL\nNew verified enquiry\n\nCUSTOMER DETAILS\nFull name: {}\nEmail: {email_label}\nVerified phone: {}\n\nTRIP DETAILS\n{}\n\nReceived: {received}\nEnquiry ID: {}\n",
        job.name, job.phone, job.message, job.id,
    );
    let email = async {
        if job.email_sent {
            return Ok(());
        }
        let reply_to = (!job.email.is_empty()).then(|| job.email.clone());
        web::block(move || {
            shared::mail::send_enquiry_email(OFFICE_EMAIL, reply_to.as_deref(), &subject, &text)
        })
        .await
        .map_err(|error| error.to_string())?
    };
    let whatsapp = async {
        if job.whatsapp_message_sid.is_some() {
            return Ok::<(), String>(());
        }
        let sid = if job.source == "trip-plan" {
            shared::twilio::send_trip_plan_whatsapp(trip_plan_template_fields(
                &label, &job.message, &job.name, &job.phone, email_label,
            )).await?
        } else {
            shared::twilio::send_tour_enquiry_whatsapp([
                &whatsapp_label, &job.name, email_label, &job.phone, &date, &travellers,
            ]).await?
        };
        let stored = sqlx::query(
            "UPDATE enquiries SET whatsapp_message_sid = $2,
                whatsapp_greeting_check_at = CASE
                    WHEN whatsapp_greeting_status IS NULL AND whatsapp_greeting_to IS NOT NULL
                    THEN COALESCE(whatsapp_greeting_check_at, NOW()) ELSE whatsapp_greeting_check_at END
             WHERE id = $1 AND tour_notification_due_at = $3 AND whatsapp_message_sid IS NULL",
        )
        .bind(job.id)
        .bind(sid)
        .bind(job.tour_notification_due_at)
        .execute(pool)
        .await
        .map_err(|error| error.to_string())?;
        if stored.rows_affected() != 0 {
            if let Err(error) = crate::bootstrap::send_ready_tour_greeting(pool, job.id).await {
                log::warn!("tour enquiry {}: could not process WhatsApp greeting: {error}", job.id);
            }
        }
        Ok(())
    };
    let (email, whatsapp) = futures_util::future::join(email, whatsapp).await;
    let email_error = email.err();
    let whatsapp_error = whatsapp.err();
    if let Some(error) = &email_error {
        log::warn!("Tour enquiry {}: email delivery failed: {error}", job.id);
    }
    if let Some(error) = &whatsapp_error {
        log::warn!("Tour enquiry {}: office WhatsApp failed: {error}", job.id);
    }
    let retry = job.tour_notification_attempts + 1 < NOTIFICATION_ATTEMPTS
        && (email_error.is_some() || whatsapp_error.is_some());
    if let Err(error) = sqlx::query(
        "UPDATE enquiries SET email_sent = $2, email_error = $3, whatsapp_error = $4,
            tour_notification_due_at = CASE WHEN $5 THEN NOW() + INTERVAL '2 minutes' END,
            tour_notification_attempts = tour_notification_attempts + 1
         WHERE id = $1 AND tour_notification_due_at = $6",
    )
    .bind(job.id)
    .bind(email_error.is_none())
    .bind(email_error)
    .bind(whatsapp_error)
    .bind(retry)
    .bind(job.tour_notification_due_at)
    .execute(pool)
    .await
    {
        log::error!("Tour enquiry {}: could not store delivery results: {error}", job.id);
    }
}

pub(super) fn configure(cfg: &mut web::ServiceConfig) {
    cfg.route("/public/tour-enquiries/session", web::get().to(session::restore))
        .route("/public/tour-enquiries/session/dismiss", web::post().to(session::dismiss))
        .route("/public/tour-enquiries/session/submit", web::post().to(submit_with_session))
        .route("/public/tour-enquiries/otp", web::post().to(request_code))
        .route(
            "/public/tour-enquiries/otp/{challenge_id}/verify",
            web::post().to(verify_code),
        );
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn trip_plan_whatsapp_fields_follow_the_approved_template_order() {
        let message = "Preferred destination: Dubai\nTraveller type: Family\nTrip duration: 5–7 days\nPreferred travel date: 2027-02-15\nNumber of travellers: 4\nTravelling with children: Yes\nChildren’s ages (years): 4, 9\nBudget preference: Comfortable\nApproximate trip budget: INR 150,000 total\nAdditional requirements: Morning departure.\nPlease call after 5.";
        assert_eq!(
            trip_plan_template_fields("Dubai", message, "Asha", "+919876543210", "asha@example.com"),
            ["Dubai", "Family", "5–7 days", "2027-02-15", "4", "Yes", "4, 9", "Comfortable",
                "INR 150,000 total", "Asha", "+919876543210", "asha@example.com", "Morning departure.\nPlease call after 5."]
        );

        let message = "Travelling with children: No\nAdditional requirements: Please call.\nApproximate trip budget: Not discussed";
        let fields = trip_plan_template_fields("Thailand", message, "Asha", "+919876543210", "Not provided");
        assert_eq!(fields[6], "Not applicable");
        assert_eq!(fields[8], "Not provided");
        assert_eq!(fields[12], "Please call.\nApproximate trip budget: Not discussed");
    }

    #[test]
    fn verification_consent_is_optional_and_separate_from_the_draft() {
        let draft = json!({
            "name": "Asha", "phone": "+919876543210",
            "target": { "kind": "service", "service_slug": "flights", "email": "asha@example.com",
                "date": null, "travellers": "2", "whatsapp_opt_in": true }
        });
        let legacy: Verification = serde_json::from_value(json!({
            "draft": draft, "code": "123456"
        }))
        .unwrap();
        assert!(!legacy.whatsapp_opt_in);
        let accepted: Verification = serde_json::from_value(json!({
            "draft": draft, "code": "123456", "whatsapp_opt_in": true
        }))
        .unwrap();
        assert!(accepted.whatsapp_opt_in);
        assert_eq!(serde_json::to_value(legacy.draft).unwrap(), draft);
        assert_eq!(serde_json::to_value(accepted.draft).unwrap(), draft);
    }

    #[test]
    fn service_enquiry_preserves_the_selected_slug_and_trip_preferences() {
        let draft: Draft = serde_json::from_value(json!({
            "name": "Asha", "phone": "9876543210",
            "target": { "kind": "service", "service_slug": "flights", "email": " Asha@Example.com ",
                "date": null, "travellers": "2", "whatsapp_opt_in": true }
        }))
        .unwrap();
        let draft = draft.validate().unwrap();
        assert_eq!(
            draft.trip_preferences(),
            (
                "asha@example.com",
                "Not specified".into(),
                "2 travellers"
            )
        );
        assert!(
            matches!(draft.target, Target::Service { service_slug, .. } if service_slug == "flights")
        );
    }

    #[test]
    fn quick_enquiry_accepts_only_supported_destinations() {
        for (slug, title) in [
            ("dubai", "Dubai"),
            ("thailand", "Thailand"),
            ("rajasthan", "Rajasthan"),
            ("jaipur", "Rajasthan"),
        ] {
            let draft: Draft = serde_json::from_value(json!({
                "name": " Asha ",
                "phone": "98765 43210",
                "target": { "kind": "destination", "destination": slug },
            }))
            .unwrap();
            let draft = draft.validate().unwrap();
            assert_eq!(draft.name, "Asha");
            assert_eq!(draft.phone, "+919876543210");
            assert_eq!(draft.trip_preferences().0, "");
            let Target::Destination { destination } = draft.target else {
                panic!("expected a destination");
            };
            assert_eq!(destination.title(), title);
        }
        assert!(serde_json::from_value::<Target>(
            json!({ "kind": "destination", "destination": "invalid" })
        )
        .is_err());
    }

    #[test]
    fn detail_enquiry_keeps_optional_dates_and_whatsapp_confirmation() {
        let id = Uuid::new_v4();
        let draft: Draft = serde_json::from_value(json!({
            "name": "Asha",
            "phone": "+44 7700 900123",
            "target": {
                "kind": "tour", "tour_id": id, "email": " Asha@Example.COM ",
                "date": null, "travellers": "3–5", "whatsapp_opt_in": true,
            },
        }))
        .unwrap();
        let draft = draft.validate().unwrap();
        assert_eq!(
            draft.trip_preferences(),
            (
                "asha@example.com",
                "Not specified".into(),
                "3–5 travellers"
            )
        );
        assert!(matches!(draft.target, Target::Tour { tour_id, .. } if tour_id == id));
        assert!(traveller_group("arbitrary").is_err());
    }
}
