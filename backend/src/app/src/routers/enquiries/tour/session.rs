use actix_web::{
    cookie::{time::Duration as CookieDuration, Cookie, SameSite},
    web, HttpRequest, HttpResponse,
};
use serde::Deserialize;
use serde_json::{json, Value};
use sqlx::{PgConnection, PgPool};
use uuid::Uuid;

use super::{digest, ApiError, ApiResponse, SITE};

const COOKIE_NAME: &str = "bw_enquiry";
const COOKIE_PATH: &str = "/public/tour-enquiries";
const DAYS: i64 = 90;

fn token_hash(token: Uuid) -> String {
    digest(b"website-enquiry-session", &[token.as_bytes()])
}

fn cookie_token(req: &HttpRequest) -> Option<Uuid> {
    Uuid::parse_str(req.cookie(COOKIE_NAME)?.value()).ok()
}

pub(super) async fn verified_response(
    req: &HttpRequest,
    conn: &mut PgConnection,
    phone: &str,
    id: Uuid,
) -> Result<HttpResponse, ApiError> {
    let lifetime = chrono::Duration::days(DAYS);
    let expiry = chrono::Utc::now() + lifetime;
    let mut token = cookie_token(req);
    if let Some(existing) = token {
        let renewed = sqlx::query(
            "UPDATE website_enquiry_sessions SET expires_at = $3
             WHERE token_hash = $1 AND phone = $2 AND expires_at > NOW()",
        )
        .bind(token_hash(existing))
        .bind(phone)
        .bind(expiry)
        .execute(&mut *conn)
        .await?;
        if renewed.rows_affected() == 0 {
            token = None;
        }
    }
    let token = match token {
        Some(token) => token,
        None => {
            let token = Uuid::new_v4();
            sqlx::query("INSERT INTO website_enquiry_sessions (token_hash, phone, expires_at) VALUES ($1, $2, $3)")
                .bind(token_hash(token))
                .bind(phone)
                .bind(expiry)
                .execute(conn)
                .await?;
            token
        }
    };
    let cookie = Cookie::build(COOKIE_NAME, token.to_string())
        .path(COOKIE_PATH)
        .http_only(true)
        .secure(true)
        .same_site(SameSite::Lax)
        .max_age(CookieDuration::days(DAYS))
        .finish();
    Ok(HttpResponse::Ok()
        .insert_header(("Cache-Control", "no-store"))
        .cookie(cookie)
        .json(json!({"data": {"id": id}, "msg": "", "success": true, "statusCode": 200})))
}

fn target_urls(target: &str) -> Result<[String; 2], ApiError> {
    let (kind, value) = target.split_once(':').unwrap_or_default();
    let path = match kind {
        "trip-plan" if value == "website" => "/enquiry".into(),
        "destination" if matches!(value, "dubai" | "thailand" | "rajasthan") => format!("/{value}"),
        "tour" if Uuid::parse_str(value).is_ok() => format!("/packages/{value}"),
        "service" if !value.is_empty() && value.len() <= 80
            && value.bytes().all(|byte| byte.is_ascii_lowercase() || byte.is_ascii_digit() || byte == b'-') =>
        {
            format!("/services/{value}")
        }
        _ => return Err(ApiError::new("Invalid enquiry page", 400)),
    };
    let alias = if path == "/rajasthan" { "/jaipur" } else { &path };
    Ok([format!("{SITE}{path}"), format!("{SITE}{alias}")])
}

pub(super) async fn submission_receipt(
    req: &HttpRequest,
    conn: &mut PgConnection,
    phone: &str,
    target: &str,
) -> Result<Option<Uuid>, ApiError> {
    let token = cookie_token(req)
        .ok_or_else(|| ApiError::new("Verify this phone number to continue.", 401))?;
    let [url, alias] = target_urls(target)?;
    let row: Option<(Option<Uuid>,)> = sqlx::query_as(
        "SELECT (SELECT CASE WHEN s.dismissed->>$5::text = e.id::text THEN NULL ELSE e.id END
             FROM enquiries e WHERE e.phone = s.phone AND e.tour_notification IS NOT NULL
               AND e.page_url IN ($3, $4)
             ORDER BY e.created_at DESC, e.id DESC LIMIT 1)
         FROM website_enquiry_sessions s
         WHERE s.token_hash = $1 AND s.phone = $2 AND s.expires_at > NOW()",
    )
    .bind(token_hash(token))
    .bind(phone)
    .bind(url)
    .bind(alias)
    .bind(target)
    .fetch_optional(conn)
    .await?;
    row.map(|(id,)| id)
        .ok_or_else(|| ApiError::new("Verify this phone number to continue.", 401))
}

#[derive(Deserialize)]
pub(super) struct SessionQuery {
    target: String,
}

pub(super) async fn restore(
    req: HttpRequest,
    pool: web::Data<PgPool>,
    query: web::Query<SessionQuery>,
) -> Result<HttpResponse, ApiError> {
    let [url, alias] = target_urls(&query.target)?;
    let state: Option<Value> = if let Some(token) = cookie_token(&req) {
        sqlx::query_scalar(
            "SELECT jsonb_build_object(
                'profile', (SELECT jsonb_build_object(
                    'name', e.name, 'phone', e.phone,
                    'email', (SELECT d.email FROM enquiries d WHERE d.phone = s.phone
                        AND d.tour_notification IS NOT NULL AND d.email <> ''
                        ORDER BY d.created_at DESC, d.id DESC LIMIT 1),
                    'travellers', (SELECT d.tour_notification->>'travellers' FROM enquiries d
                        WHERE d.phone = s.phone AND d.tour_notification IS NOT NULL
                            AND d.tour_notification->>'travellers' <> 'Not specified'
                        ORDER BY d.created_at DESC, d.id DESC LIMIT 1))
                    FROM enquiries e WHERE e.phone = s.phone AND e.tour_notification IS NOT NULL
                    ORDER BY e.created_at DESC, e.id DESC LIMIT 1),
                'receipt', (SELECT CASE WHEN s.dismissed->>$4::text = e.id::text THEN NULL
                    ELSE jsonb_build_object('id', e.id, 'name', e.name, 'target', $4::text) END
                    FROM enquiries e WHERE e.phone = s.phone AND e.tour_notification IS NOT NULL
                        AND e.page_url IN ($2, $3)
                    ORDER BY e.created_at DESC, e.id DESC LIMIT 1))
             FROM website_enquiry_sessions s WHERE s.token_hash = $1 AND s.expires_at > NOW()",
        )
        .bind(token_hash(token))
        .bind(url)
        .bind(alias)
        .bind(&query.target)
        .fetch_optional(pool.get_ref())
        .await?
    } else {
        None
    };
    Ok(HttpResponse::Ok()
        .insert_header(("Cache-Control", "private, no-store"))
        .insert_header(("Vary", "Cookie"))
        .json(json!({"data": state, "msg": "", "success": true, "statusCode": 200})))
}

#[derive(Deserialize)]
pub(super) struct Dismiss {
    target: String,
    id: Uuid,
}

pub(super) async fn dismiss(
    req: HttpRequest,
    pool: web::Data<PgPool>,
    body: web::Json<Dismiss>,
) -> Result<ApiResponse<Value>, ApiError> {
    let [url, alias] = target_urls(&body.target)?;
    if let Some(token) = cookie_token(&req) {
        sqlx::query(
            "UPDATE website_enquiry_sessions s SET dismissed = jsonb_set(
                s.dismissed, ARRAY[$2::text], to_jsonb($3::uuid), true)
             WHERE s.token_hash = $1 AND s.expires_at > NOW()
               AND $3 = (SELECT e.id FROM enquiries e WHERE e.phone = s.phone
                   AND e.tour_notification IS NOT NULL AND e.page_url IN ($4, $5)
                   ORDER BY e.created_at DESC, e.id DESC LIMIT 1)",
        )
        .bind(token_hash(token))
        .bind(&body.target)
        .bind(body.id)
        .bind(url)
        .bind(alias)
        .execute(pool.get_ref())
        .await?;
    }
    Ok(ApiResponse(json!({})))
}
