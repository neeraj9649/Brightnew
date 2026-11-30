# PHP Uploader

Small Hostinger-friendly upload service for the Rust API.

The Rust API sends multipart files to `upload.php` with a UUID `file_id`.
Files are stored flat as `uploads/<file_id>.<ext>`, and `upload.php` returns the direct link
`https://<host>/uploads/<file_id>.<ext>` as `url`. `file.php?id=<file_id>` also works, including for
older files stored in `uploads/<namespace>/<owner>/` (each file's metadata keeps its own path).
Live host: `https://resources.brightwingstravel.com`.
Only that id is stored in the main database. Files and metadata live on the
Hostinger server.

## Deploy

Upload this `php_uploader` folder to Hostinger, for example:

```txt
public_html/php_uploader
```

Create writable directories:

```txt
php_uploader/uploads
php_uploader/storage
php_uploader/storage/meta
```

Set permissions so PHP can write to them.

## Configure

Copy `config.example.php` to `config.local.php` and set a strong token:

```php
<?php
return [
    'upload_token' => 'change-this-secret',
];
```

Configure the VPS Rust app:

```txt
PHP_UPLOADER_BASE_URL=https://your-domain.com/php_uploader
PHP_UPLOADER_TOKEN=change-this-secret
```

Alternatively set `PHP_UPLOADER_UPLOAD_URL` directly:

```txt
PHP_UPLOADER_UPLOAD_URL=https://your-domain.com/php_uploader/upload.php
```

Story videos use the authenticated `story-videos` namespace, which accepts MP4 and WebM up to 100 MB. On Hostinger, set PHP `upload_max_filesize` to at least `100M` and `post_max_size` to at least `105M`. The hosting request body limit must also allow the multipart upload. On the API host, apply the `/uploads/story-video` location from `backend/deploy/nginx-bp.conf` to the active HTTPS virtual host.

## API

Upload:

```bash
curl -X POST "https://your-domain.com/php_uploader/upload.php" \
  -H "X-Upload-Token: change-this-secret" \
  -F "file_id=550e8400-e29b-41d4-a716-446655440000" \
  -F "namespace=sales/profile-photo" \
  -F "owner_id=user-id" \
  -F "file=@profile.jpg"
```

Response:

```json
{
  "success": true,
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "filename": "550e8400-e29b-41d4-a716-446655440000.jpg",
  "path": "sales/profile-photo/user-id/550e8400-e29b-41d4-a716-446655440000.jpg",
  "url": "https://your-domain.com/php_uploader/file.php?id=550e8400-e29b-41d4-a716-446655440000"
}
```

Fetch:

```txt
GET /php_uploader/file.php?id=<file-id>
```
