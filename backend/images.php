<?php

declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Gallery endpoint  —  GET /scanvault/backend/images.php
|--------------------------------------------------------------------------
|
| Called by scanvault2/src/api.js -> getGalleryImages(), which is used by the
| React Gallery page. It returns only photos the admin marked as visible.
|
| Response:
|   { "images": [ { id, name, title, alt, category, categoryLabel,
|                   mimeType, fileSize, createdAt, url, source } ] }
|   source is "upload" for a file in backend/uploads, "url" for a linked image.
|
*/

require_once __DIR__ . DIRECTORY_SEPARATOR . 'helpers.php';
require_once __DIR__ . DIRECTORY_SEPARATOR . 'config.php';
require_once __DIR__ . DIRECTORY_SEPARATOR . 'image-upload.php';

scanvault_apply_cors(['GET']);
scanvault_only_method('GET');

try {
    $pdo = scanvault_pdo();
    $rows = $pdo->query(
        'SELECT id, original_name, stored_name, url, title, alt_text, category, mime_type, file_size, created_at
         FROM images
         WHERE is_visible = 1
         ORDER BY sort_order ASC, created_at DESC, id DESC'
    )->fetchAll();
} catch (PDOException $exception) {
    error_log('Gallery database error: ' . $exception->getMessage());
    scanvault_json(500, ['error' => 'The gallery could not be loaded from the database.']);
}

// Uploaded files live next to this script, for example:
// /scanvault/backend/uploads/6f1c....jpg
$localUploadFolder = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/')), '/') . '/uploads/';
$uploadFolder = scanvault_media_url('uploads/', $localUploadFolder);

$images = [];
foreach ($rows as $row) {
    $title = trim((string) ($row['title'] ?? ''));
    $title = $title !== '' ? $title : (string) $row['original_name'];
    $linkedUrl = trim((string) ($row['url'] ?? ''));

    $images[] = [
        'id' => (int) $row['id'],
        'name' => (string) $row['original_name'],
        'title' => $title,
        'alt' => trim((string) ($row['alt_text'] ?? '')) ?: $title,
        'category' => scanvault_image_category((string) ($row['category'] ?? 'other')),
        'categoryLabel' => scanvault_image_category_label((string) ($row['category'] ?? 'other')),
        'mimeType' => (string) $row['mime_type'],
        'fileSize' => (int) $row['file_size'],
        'createdAt' => (string) $row['created_at'],
        'url' => $linkedUrl !== '' ? $linkedUrl : $uploadFolder . $row['stored_name'],
        'source' => $linkedUrl !== '' ? 'url' : 'upload',
    ];
}

scanvault_json(200, ['images' => $images]);
