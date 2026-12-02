use actix_web::{middleware::from_fn, web};
use auth::api::middlewares::jwt_extractor::check_permission_middleware;
use base::{
    error::{ApiError, ApiResponse},
    role,
};
use serde::{Deserialize, Serialize};
use sqlx::PgPool;
use uuid::Uuid;

#[derive(Deserialize)]
struct StoryInput {
    location: String,
    title: String,
    thumbnail: String,
    #[serde(default)]
    videos: Vec<String>,
    description: String,
    #[serde(default)]
    show_on_home: bool,
}

#[derive(Serialize, sqlx::FromRow)]
struct StoryCard {
    id: Uuid,
    location: String,
    title: String,
    thumbnail: String,
}

#[derive(Serialize, sqlx::FromRow)]
struct Story {
    id: Uuid,
    location: String,
    title: String,
    thumbnail: String,
    videos: Vec<String>,
    description: String,
    show_on_home: bool,
}

// Include the standalone destination pages even when they have no published tours.
const LOCATIONS: &str = "SELECT DISTINCT ON (lower(location)) location FROM (
    SELECT location, 0 AS priority FROM (VALUES ('Dubai'), ('Thailand'), ('Rajasthan')) AS destinations(location)
    UNION ALL
    SELECT trim(location), 1 FROM tours WHERE trim(location) <> ''
    UNION ALL
    SELECT location, 2 FROM traveller_stories
) AS options ORDER BY lower(location), priority, location";

async fn locations(pool: web::Data<PgPool>) -> Result<ApiResponse<Vec<String>>, ApiError> {
    Ok(ApiResponse(
        sqlx::query_scalar(LOCATIONS)
            .fetch_all(pool.get_ref())
            .await?,
    ))
}

#[derive(Deserialize)]
struct StoryQuery {
    location: Option<String>,
    #[serde(default)]
    home: bool,
    limit: Option<i64>,
    offset: Option<i64>,
}

async fn public_list(
    pool: web::Data<PgPool>,
    query: web::Query<StoryQuery>,
) -> Result<ApiResponse<Vec<StoryCard>>, ApiError> {
    let stories = sqlx::query_as(
        "SELECT id, location, title, thumbnail FROM traveller_stories
         WHERE (NOT $1 OR show_on_home)
           AND ($2::text IS NULL OR lower(location) = lower(trim($2)))
         ORDER BY created_at DESC, id DESC LIMIT $3 OFFSET $4",
    )
    .bind(query.home)
    .bind(query.location.as_deref().map(super::tours::destination_location))
    .bind(query.limit.unwrap_or(24).clamp(1, 50))
    .bind(query.offset.unwrap_or(0).max(0))
    .fetch_all(pool.get_ref())
    .await?;
    Ok(ApiResponse(stories))
}

async fn public_detail(
    pool: web::Data<PgPool>,
    id: web::Path<Uuid>,
) -> Result<ApiResponse<Story>, ApiError> {
    let story = sqlx::query_as(
        "SELECT id, location, title, thumbnail, videos, description, show_on_home
         FROM traveller_stories WHERE id = $1",
    )
    .bind(id.into_inner())
    .fetch_optional(pool.get_ref())
    .await?
    .ok_or_else(|| ApiError::new("This story is unavailable.", 404))?;
    Ok(ApiResponse(story))
}

async fn admin_list(pool: web::Data<PgPool>) -> Result<ApiResponse<Vec<Story>>, ApiError> {
    Ok(ApiResponse(
        sqlx::query_as(
            "SELECT id, location, title, thumbnail, videos, description, show_on_home
         FROM traveller_stories ORDER BY created_at DESC, id DESC",
        )
        .fetch_all(pool.get_ref())
        .await?,
    ))
}

async fn save(
    pool: &PgPool,
    id: Option<Uuid>,
    mut story: StoryInput,
) -> Result<ApiResponse<Story>, ApiError> {
    story.title = story.title.trim().to_owned();
    story.description = story.description.trim().to_owned();
    if story.title.is_empty() || story.title.chars().count() > 160 {
        return Err(ApiError::new("Enter a title of up to 160 characters.", 400));
    }
    if story.description.is_empty() || story.description.chars().count() > 12000 {
        return Err(ApiError::new(
            "Enter a description of up to 12,000 characters.",
            400,
        ));
    }
    story.thumbnail = story.thumbnail.trim().to_owned();
    if !super::blog::is_image_url(&story.thumbnail) {
        return Err(ApiError::new("Upload a portrait thumbnail.", 400));
    }
    for url in &mut story.videos {
        *url = url.trim().to_owned();
    }
    if story.videos.len() > 1
        || story
            .videos
            .iter()
            .any(|url| !url.starts_with("https://") || !super::blog::is_image_url(url))
    {
        return Err(ApiError::new("Choose a single story video.", 400));
    }
    let location: String = sqlx::query_scalar(&format!(
        "SELECT location FROM ({LOCATIONS}) AS locations WHERE lower(location) = lower(trim($1))"
    ))
    .bind(super::tours::destination_location(&story.location))
    .fetch_optional(pool)
    .await?
    .ok_or_else(|| ApiError::new("Choose a location from the list.", 400))?;

    let query = if id.is_some() {
        "UPDATE traveller_stories SET location=$2, title=$3, thumbnail=$4, videos=$5, description=$6, show_on_home=$7
         WHERE id=$1 RETURNING id, location, title, thumbnail, videos, description, show_on_home"
    } else {
        "INSERT INTO traveller_stories (id, location, title, thumbnail, videos, description, show_on_home)
         VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id, location, title, thumbnail, videos, description, show_on_home"
    };
    let saved = sqlx::query_as(query)
        .bind(id.unwrap_or_else(Uuid::new_v4))
        .bind(location)
        .bind(story.title)
        .bind(story.thumbnail)
        .bind(story.videos)
        .bind(story.description)
        .bind(story.show_on_home)
        .fetch_optional(pool)
        .await?
        .ok_or_else(|| ApiError::new("This story is unavailable.", 404))?;
    Ok(ApiResponse(saved))
}

async fn create(
    pool: web::Data<PgPool>,
    body: web::Json<StoryInput>,
) -> Result<ApiResponse<Story>, ApiError> {
    save(pool.get_ref(), None, body.into_inner()).await
}

async fn update(
    pool: web::Data<PgPool>,
    id: web::Path<Uuid>,
    body: web::Json<StoryInput>,
) -> Result<ApiResponse<Story>, ApiError> {
    save(pool.get_ref(), Some(id.into_inner()), body.into_inner()).await
}

pub fn stories_routes(cfg: &mut web::ServiceConfig) {
    cfg.route("/public/stories", web::get().to(public_list))
        .route("/public/stories/{id}", web::get().to(public_detail))
        .service(
            web::scope("/admin/stories")
                .wrap(from_fn(|req, next| async move {
                    check_permission_middleware(req, next, role::ADMIN_ONLY).await
                }))
                .route("", web::get().to(admin_list))
                .route("", web::post().to(create))
                .route("/locations", web::get().to(locations))
                .route("/{id}", web::put().to(update)),
        );
}
