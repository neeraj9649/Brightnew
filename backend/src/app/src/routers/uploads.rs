use actix_multipart::Multipart;
use actix_web::{
    middleware::from_fn,
    web::{self, ServiceConfig},
};
use auth::api::middlewares::jwt_extractor::check_permission_middleware;
use base::error::{ApiError, ApiResponse};
use base::jwt_claims::JwtClaims;
use base::role::{ADMIN_ONLY, STAFF};

const MAX_FILE_SIZE: usize = 10 * 1024 * 1024;
const MAX_STORY_VIDEO_SIZE: usize = 100_000_000;
const STORY_VIDEO_NAMESPACE: &str = "story-videos";
use futures_util::TryStreamExt;
use serde::Serialize;

const STORY_VIDEO_EXTENSIONS: &[&str] = &["mp4", "webm"];
const IMAGE_EXTENSIONS: &[&str] = &["jpg", "jpeg", "png", "webp", "gif"];
const DOCUMENT_EXTENSIONS: &[&str] = &[
    "jpg", "jpeg", "png", "webp", "gif", "pdf", "doc", "docx", "xls", "xlsx", "csv", "txt",
];

/// Lower-cased extension of `filename` when it is on the allowed list.
fn allowed_extension(filename: &str, allowed: &[&str]) -> Option<String> {
    let (_, ext) = filename.rsplit_once('.')?;
    let ext = ext.trim().to_ascii_lowercase();
    allowed.contains(&ext.as_str()).then_some(ext)
}

/// The file's leading bytes must match what its extension claims, for the
/// formats we can recognise cheaply (the rest are accepted by extension alone).
fn content_matches(ext: &str, bytes: &[u8]) -> bool {
    match ext {
        "jpg" | "jpeg" => bytes.starts_with(&[0xFF, 0xD8, 0xFF]),
        "png" => bytes.starts_with(&[0x89, b'P', b'N', b'G']),
        "gif" => bytes.starts_with(b"GIF8"),
        "webp" => bytes.len() > 12 && &bytes[0..4] == b"RIFF" && &bytes[8..12] == b"WEBP",
        "mp4" => bytes.get(4..8) == Some(b"ftyp"),
        "webm" => bytes.starts_with(&[0x1A, 0x45, 0xDF, 0xA3]),
        "pdf" => bytes.starts_with(b"%PDF"),
        _ => true,
    }
}

#[derive(Serialize)]
struct UploadedFileDTO {
    file_id: String,
    url: String,
}

async fn upload_to_namespace(
    mut payload: Multipart,
    claims: JwtClaims,
    namespace: &str,
    allowed_extensions: &[&str],
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    let mut field = payload
        .try_next()
        .await
        .map_err(|err| ApiError::new(err.to_string(), 400))?
        .ok_or_else(|| ApiError::new("No file provided", 400))?;

    if field.content_disposition().get_name() != Some("file")
        || field.content_disposition().get_filename().is_none()
    {
        return Err(ApiError::new(
            "Expected a multipart file field named 'file'",
            400,
        ));
    }

    let original = field
        .content_disposition()
        .get_filename()
        .unwrap_or("")
        .to_string();
    let Some(ext) = allowed_extension(&original, allowed_extensions) else {
        return Err(ApiError::new(
            format!(
                "This file type is not allowed. Allowed: {}",
                allowed_extensions.join(", ")
            ),
            400,
        ));
    };
    // Only the vetted extension is forwarded; the client's own file name is not.
    let filename = format!("upload.{ext}");
    let (max_size, size_error) = if namespace == STORY_VIDEO_NAMESPACE {
        (
            MAX_STORY_VIDEO_SIZE,
            "Video exceeds the 100 MB upload limit",
        )
    } else {
        (MAX_FILE_SIZE, "File exceeds the 10 MiB upload limit")
    };
    let content_type = match ext.as_str() {
        "mp4" => Some("video/mp4".to_owned()),
        "webm" => Some("video/webm".to_owned()),
        _ => field.content_type().map(|mime| mime.to_string()),
    };

    let mut bytes = web::BytesMut::new();
    while let Some(chunk) = field
        .try_next()
        .await
        .map_err(|err| ApiError::new(err.to_string(), 400))?
    {
        if bytes.len().saturating_add(chunk.len()) > max_size {
            return Err(ApiError::new(size_error, 413));
        }
        bytes.extend_from_slice(&chunk);
    }
    if bytes.is_empty() {
        return Err(ApiError::new("File must not be empty", 400));
    }
    if !content_matches(&ext, &bytes) {
        return Err(ApiError::new(
            "The file content does not match its type",
            400,
        ));
    }
    drop(field);
    if payload
        .try_next()
        .await
        .map_err(|err| ApiError::new(err.to_string(), 400))?
        .is_some()
    {
        return Err(ApiError::new("Upload exactly one file per request", 400));
    }

    let uploaded = shared::cloud_storage::php_uploader::upload_file_bytes_to_php_uploader(
        bytes.freeze(),
        &filename,
        content_type.as_deref(),
        namespace,
        &claims.sub.to_string(),
    )
    .await
    .map_err(|err| {
        log::error!("PHP upload failed: {err}");
        ApiError::new("File upload failed", 502)
    })?;

    // The uploader's direct link (uploads/<id>.<ext>), or file.php?id= when it doesn't send one.
    let url = uploaded.public_url().map_err(|err| {
        log::error!("PHP file URL configuration failed: {err}");
        ApiError::new("File URL is not configured", 500)
    })?;

    Ok(ApiResponse(UploadedFileDTO {
        file_id: uploaded.id,
        url,
    }))
}

async fn upload_profile_image_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    upload_to_namespace(payload, claims, "profile-images", IMAGE_EXTENSIONS).await
}

async fn upload_booking_document_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    upload_to_namespace(payload, claims, "booking-documents", DOCUMENT_EXTENSIONS).await
}

async fn upload_visa_document_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    upload_to_namespace(payload, claims, "visa-documents", DOCUMENT_EXTENSIONS).await
}

async fn upload_quotation_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    require_role(&claims, STAFF)?;
    upload_to_namespace(payload, claims, "quotations", DOCUMENT_EXTENSIONS).await
}

async fn upload_expense_receipt_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    require_role(&claims, STAFF)?;
    upload_to_namespace(payload, claims, "expense-receipts", DOCUMENT_EXTENSIONS).await
}

async fn upload_support_attachment_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    upload_to_namespace(payload, claims, "support-attachments", DOCUMENT_EXTENSIONS).await
}

async fn upload_reward_image_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    require_role(&claims, ADMIN_ONLY)?;
    upload_to_namespace(payload, claims, "reward-images", IMAGE_EXTENSIONS).await
}

async fn upload_story_video_handler(
    payload: Multipart,
    claims: JwtClaims,
) -> Result<ApiResponse<UploadedFileDTO>, ApiError> {
    require_role(&claims, ADMIN_ONLY)?;
    upload_to_namespace(
        payload,
        claims,
        STORY_VIDEO_NAMESPACE,
        STORY_VIDEO_EXTENSIONS,
    )
    .await
}

fn require_role(claims: &JwtClaims, roles: &[&str]) -> Result<(), ApiError> {
    if !roles.contains(&claims.role.as_str()) {
        return Err(ApiError::new("Forbidden", 403));
    }
    Ok(())
}

pub fn uploads_routes(cfg: &mut ServiceConfig) {
    cfg.service(
        web::scope("/uploads")
            .wrap(from_fn(|req, next| async move {
                check_permission_middleware(req, next, &[]).await
            }))
            .route(
                "/profile-image",
                web::post().to(upload_profile_image_handler),
            )
            .route(
                "/booking-document",
                web::post().to(upload_booking_document_handler),
            )
            .route(
                "/visa-document",
                web::post().to(upload_visa_document_handler),
            )
            .route("/quotation", web::post().to(upload_quotation_handler))
            .route(
                "/expense-receipt",
                web::post().to(upload_expense_receipt_handler),
            )
            .route(
                "/support-attachment",
                web::post().to(upload_support_attachment_handler),
            )
            .route("/reward-image", web::post().to(upload_reward_image_handler))
            .route("/story-video", web::post().to(upload_story_video_handler)),
    );
}

#[cfg(test)]
mod tests {
    use super::*;
    use actix_web::{http::StatusCode, test, App, HttpMessage};
    use std::io::{Read, Write};
    use uuid::Uuid;

    fn multipart(name: &str, data: &str) -> String {
        multipart_file(name, "receipt.pdf", "application/pdf", data)
    }

    fn multipart_file(name: &str, filename: &str, content_type: &str, data: &str) -> String {
        format!("--boundary\r\nContent-Disposition: form-data; name=\"{name}\"; filename=\"{filename}\"\r\nContent-Type: {content_type}\r\n\r\n{data}\r\n--boundary--\r\n")
    }

    #[actix_web::test]
    async fn validates_and_forwards_uploads() {
        let owner = Uuid::new_v4();
        let app = test::init_service(
            App::new()
                .route("/profile", web::post().to(upload_profile_image_handler))
                .route("/visa", web::post().to(upload_visa_document_handler))
                .route("/document", web::post().to(upload_booking_document_handler))
                .route("/quotation", web::post().to(upload_quotation_handler))
                .route("/receipt", web::post().to(upload_expense_receipt_handler))
                .route("/reward", web::post().to(upload_reward_image_handler))
                .route("/story-video", web::post().to(upload_story_video_handler))
                .route(
                    "/support",
                    web::post().to(upload_support_attachment_handler),
                ),
        )
        .await;
        let send = |path: &str, body: String, role: &str| {
            let req = test::TestRequest::post()
                .uri(path)
                .insert_header(("Content-Type", "multipart/form-data; boundary=boundary"))
                .set_payload(body)
                .to_request();
            req.extensions_mut().insert(JwtClaims {
                sub: owner,
                role: role.to_string(),
                exp: usize::MAX,
                iat: 0,
                sid: None,
            });
            req
        };
        for (body, status) in [
            ("--boundary--\r\n".to_string(), StatusCode::BAD_REQUEST),
            (multipart("other", "test"), StatusCode::BAD_REQUEST),
            (multipart("file", ""), StatusCode::BAD_REQUEST),
            (
                multipart("file", &"a".repeat(MAX_FILE_SIZE + 1)),
                StatusCode::PAYLOAD_TOO_LARGE,
            ),
            (
                multipart("file", "%PDF-one")
                    .replace("--boundary--\r\n", &multipart("file", "%PDF-two")),
                StatusCode::BAD_REQUEST,
            ),
            (multipart("file", "not a PDF"), StatusCode::BAD_REQUEST),
            (
                multipart_file("file", "script.exe", "application/pdf", "%PDF-test"),
                StatusCode::BAD_REQUEST,
            ),
        ] {
            let response = test::call_service(&app, send("/document", body, "customer")).await;
            assert_eq!(response.status(), status);
        }
        for (path, role) in [
            ("/quotation", "customer"),
            ("/receipt", "customer"),
            ("/reward", "employee"),
            ("/story-video", "employee"),
        ] {
            let response =
                test::call_service(&app, send(path, multipart("file", "test"), role)).await;
            assert_eq!(response.status(), StatusCode::FORBIDDEN);
        }
        for (path, role) in [("/profile", "customer"), ("/reward", "super_admin")] {
            let response =
                test::call_service(&app, send(path, multipart("file", "%PDF-test"), role)).await;
            assert_eq!(response.status(), StatusCode::BAD_REQUEST);
        }

        let invalid_video = multipart_file("file", "clip.mp4", "video/mp4", "not a video");
        let response = test::call_service(&app, send("/story-video", invalid_video, "admin")).await;
        assert_eq!(response.status(), StatusCode::BAD_REQUEST);

        let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let base = format!("http://{}", listener.local_addr().unwrap());
        std::env::set_var("PHP_UPLOADER_BASE_URL", &base);
        std::env::set_var("PHP_UPLOADER_UPLOAD_URL", format!("{base}/upload.php"));
        std::env::set_var("PHP_UPLOADER_TOKEN", "test-upload-token");
        let file_id = Uuid::new_v4().to_string();
        let expected_id = file_id.clone();
        let server = std::thread::spawn(move || {
            for namespace in [
                "booking-documents",
                "quotations",
                "expense-receipts",
                "support-attachments",
                "reward-images",
                "profile-images",
                "visa-documents",
                STORY_VIDEO_NAMESPACE,
            ] {
                let (mut stream, _) = listener.accept().unwrap();
                stream
                    .set_read_timeout(Some(std::time::Duration::from_secs(10)))
                    .unwrap();
                let mut request = Vec::new();
                let mut buf = [0; 4096];
                loop {
                    let n = stream.read(&mut buf).unwrap();
                    assert!(n > 0);
                    request.extend_from_slice(&buf[..n]);
                    if let Some(end) = request.windows(4).position(|w| w == b"\r\n\r\n") {
                        let headers = String::from_utf8_lossy(&request[..end]).to_lowercase();
                        let length: usize = headers
                            .lines()
                            .find_map(|line| line.strip_prefix("content-length: "))
                            .unwrap()
                            .parse()
                            .unwrap();
                        if request.len() >= end + 4 + length {
                            break;
                        }
                    }
                }
                let request = String::from_utf8(request).unwrap();
                assert!(request.starts_with("POST /upload.php HTTP/1.1"));
                assert!(request
                    .to_lowercase()
                    .contains("x-upload-token: test-upload-token"));
                assert!(request.contains(namespace));
                assert!(request.contains(&owner.to_string()));
                if namespace == STORY_VIDEO_NAMESPACE {
                    assert!(request.contains("video/mp4"));
                    assert!(request.contains("ftypisom"));
                } else if namespace.ends_with("images") {
                    assert!(request.contains("image/gif"));
                    assert!(request.contains("GIF89a-test"));
                } else {
                    assert!(request.contains("application/pdf"));
                    assert!(request.contains("%PDF-test"));
                }
                let response = format!(r#"{{"success":true,"id":"{expected_id}"}}"#);
                write!(stream, "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}", response.len(), response).unwrap();
            }
        });
        for (path, role) in [
            ("/document", "customer"),
            ("/quotation", "employee"),
            ("/receipt", "admin"),
            ("/support", "customer"),
            ("/reward", "super_admin"),
            ("/profile", "customer"),
            ("/visa", "customer"),
            ("/story-video", "admin"),
        ] {
            let body = if path == "/story-video" {
                multipart_file(
                    "file",
                    "clip.mp4",
                    "application/octet-stream",
                    "\0\0\0\x18ftypisom",
                )
            } else if matches!(path, "/reward" | "/profile") {
                multipart_file("file", "photo.GIF", "image/gif", "GIF89a-test")
            } else {
                multipart("file", "%PDF-test")
            };
            let response = test::call_service(&app, send(path, body, role)).await;
            assert_eq!(response.status(), StatusCode::OK);
            let json: serde_json::Value = test::read_body_json(response).await;
            assert_eq!(json["data"]["file_id"], file_id);
            assert_eq!(json["data"]["url"], format!("{base}/file.php?id={file_id}"));
        }
        server.join().unwrap();
        std::env::remove_var("PHP_UPLOADER_BASE_URL");
        std::env::remove_var("PHP_UPLOADER_UPLOAD_URL");
        std::env::remove_var("PHP_UPLOADER_TOKEN");
    }
}
