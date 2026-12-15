<?php

declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Gallery sections
|--------------------------------------------------------------------------
|
| Every image belongs to one section, so the React gallery can show the
| mobile screens separately from the admin panel screens. "other" is the
| fallback for anything that does not fit those two groups.
|
*/

/**
 * The section keys and the labels shown in the admin and on the site.
 *
 * @return array<string, array{label:string, description:string}>
 */
function scanvault_image_categories(): array
{
    return [
        'mobile' => [
            'label' => 'Mobile app',
            'description' => 'Screens from the ScanVault mobile app.',
        ],
        'admin' => [
            'label' => 'Admin panel',
            'description' => 'Screens from the PHP admin dashboard.',
        ],
        'manager' => [
            'label' => 'Manager panel',
            'description' => 'Screens from the ScanVault manager panel.',
        ],
        'other' => [
            'label' => 'Other images',
            'description' => 'Everything else the team wants to share.',
        ],
    ];
}

/** Turn a submitted section value into a valid key. Unknown values become "other". */
function scanvault_image_category(string $value): string
{
    $value = strtolower(trim($value));

    return array_key_exists($value, scanvault_image_categories()) ? $value : 'other';
}

/** The label for a section key, for example "Admin panel". */
function scanvault_image_category_label(string $value): string
{
    $categories = scanvault_image_categories();
    $key = scanvault_image_category($value);

    return $categories[$key]['label'];
}

/*
|--------------------------------------------------------------------------
| Saving uploaded gallery images
|--------------------------------------------------------------------------
|
| Used only by /admin/gallery.php. A file is checked, moved into
| backend/uploads with a random name, and then recorded in the images table.
|
| The function returns:
|   ['id' => 12]              when the image was saved
|   ['error' => 'message']    when the visitor needs to fix something
|
| It does not throw exceptions for normal mistakes, so the gallery page can
| simply show the error text.
|
*/

/**
 * Save one uploaded media file and add it to the gallery.
 *
 * @param array{name?:string, tmp_name?:string, error?:int, size?:int} $file
 * @param string|null $title    optional title; a readable one is made from the file name
 * @param string      $category "mobile", "admin" or "other"
 * @return array{id?:int, error?:string}
 */
function scanvault_save_uploaded_image(array $file, ?string $title = null, string $category = 'other'): array
{
    $maxBytes = 5 * 1024 * 1024;

    $uploadError = (int) ($file['error'] ?? UPLOAD_ERR_NO_FILE);
    if ($uploadError === UPLOAD_ERR_NO_FILE) {
        return ['error' => 'Select an image to upload.'];
    }
    if ($uploadError !== UPLOAD_ERR_OK) {
        return ['error' => 'The image upload failed. Please try a smaller file.'];
    }

    $size = (int) ($file['size'] ?? 0);
    if ($size <= 0 || $size > $maxBytes) {
        return ['error' => 'The image must be a file of 5 MB or smaller.'];
    }

    $temporaryPath = (string) ($file['tmp_name'] ?? '');
    if (!is_uploaded_file($temporaryPath)) {
        return ['error' => 'The upload could not be verified. Please try again.'];
    }

    // Look at the real file content instead of trusting the file extension.
    $mimeType = (new finfo(FILEINFO_MIME_TYPE))->file($temporaryPath);
    $allowedTypes = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/gif' => 'gif',
        'image/webp' => 'webp',
        'video/mp4' => 'mp4',
        'video/webm' => 'webm',
    ];

    if (!is_string($mimeType) || !isset($allowedTypes[$mimeType])) {
        return ['error' => 'Only JPEG, PNG, GIF, WebP, MP4 and WebM files are supported.'];
    }

    if (str_starts_with($mimeType, 'image/') && getimagesize($temporaryPath) === false) {
        return ['error' => 'That file is not a valid image.'];
    }

    $uploadFolder = __DIR__ . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($uploadFolder) && !mkdir($uploadFolder, 0755, true) && !is_dir($uploadFolder)) {
        return ['error' => 'The upload folder could not be created.'];
    }

    // A random name means two photos called "photo.jpg" never clash.
    $storedName = bin2hex(random_bytes(16)) . '.' . $allowedTypes[$mimeType];
    if (!move_uploaded_file($temporaryPath, $uploadFolder . DIRECTORY_SEPARATOR . $storedName)) {
        return ['error' => 'The image could not be saved on the server.'];
    }

    $originalName = basename((string) ($file['name'] ?? 'image'));
    $cleanTitle = trim((string) $title);

    // When no title is given, turn "mobile-folder-list.jpg" into
    // "Mobile folder list" so the gallery looks finished immediately.
    if ($cleanTitle === '') {
        $cleanTitle = ucfirst(trim(str_replace(['-', '_'], ' ', pathinfo($originalName, PATHINFO_FILENAME))));
    }

    try {
        $pdo = scanvault_pdo();
        $statement = $pdo->prepare(
            'INSERT INTO images (original_name, stored_name, title, category, mime_type, file_size)
             VALUES (:original_name, :stored_name, :title, :category, :mime_type, :file_size)'
        );
        $statement->execute([
            'original_name' => mb_substr($originalName, 0, 255),
            'stored_name' => $storedName,
            'title' => $cleanTitle === '' ? null : mb_substr($cleanTitle, 0, 255),
            'category' => scanvault_image_category($category),
            'mime_type' => $mimeType,
            'file_size' => $size,
        ]);
    } catch (PDOException $exception) {
        // Do not leave an orphan file behind when the database insert fails.
        @unlink($uploadFolder . DIRECTORY_SEPARATOR . $storedName);
        error_log('Image upload database error: ' . $exception->getMessage());

        return ['error' => 'The image could not be saved to the database. Run the setup page and try again.'];
    }

    return ['id' => (int) $pdo->lastInsertId()];
}
