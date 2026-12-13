<?php

declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Site settings endpoint  —  GET /scanvault/backend/site.php
|--------------------------------------------------------------------------
|
| Called by scanvault2/src/api.js -> getSiteSettings().
| The texts are edited in /admin/settings.php.
|
| If MySQL is not running the defaults below are returned instead, so the
| React site never shows a broken page because of a stopped database.
|
*/

require_once __DIR__ . DIRECTORY_SEPARATOR . 'helpers.php';
require_once __DIR__ . DIRECTORY_SEPARATOR . 'config.php';

scanvault_apply_cors(['GET']);
scanvault_only_method('GET');

$settings = [
    'site_name' => 'ScanVault',
    'site_tagline' => 'Uploaded images',
    'site_intro' => 'Images added in the admin gallery appear here.',
    'contact_email' => '',
    'contact_phone' => '',
    'contact_address' => '',
];

try {
    $pdo = scanvault_pdo();
    foreach ($pdo->query('SELECT setting_key, setting_value FROM site_settings')->fetchAll() as $row) {
        // Only known keys are copied, so an unexpected row cannot leak data.
        if (array_key_exists($row['setting_key'], $settings)) {
            $settings[$row['setting_key']] = (string) $row['setting_value'];
        }
    }
} catch (Throwable $exception) {
    error_log('Site settings database error: ' . $exception->getMessage());
}

scanvault_json(200, ['settings' => $settings]);
