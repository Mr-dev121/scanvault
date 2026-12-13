<?php

declare(strict_types=1);

require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'backend' . DIRECTORY_SEPARATOR . 'config.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'backend' . DIRECTORY_SEPARATOR . 'image-upload.php';

if (PHP_SAPI !== 'cli' && session_status() !== PHP_SESSION_ACTIVE) {
    session_name('scanvault_admin');
    session_set_cookie_params(scanvault_session_cookie_options());
    session_start();
}

const ADMIN_SESSION_KEY = 'scanvault_admin_user';

/**
 * Where the React site runs. In local development, start Vite from frontend/
 * and the dashboard's links open port 5173.
 * Change the address here, or set SCANVAULT_SITE_URL, if you use another port.
 */
define('ADMIN_SITE_URL', getenv('SCANVAULT_SITE_URL') ?: 'http://localhost:5173/');
define('ADMIN_APP_URL', getenv('SCANVAULT_ADMIN_URL') ?: rtrim(ADMIN_SITE_URL, '/') . '/admin/');
define('ADMIN_INSTALL_URL', getenv('SCANVAULT_INSTALL_URL') ?: '/scanvault/admin/install.php');

function admin_react_redirect(string $section = ''): never
{
    $target = rtrim(ADMIN_APP_URL, '/');
    if ($section !== '' && $section !== 'dashboard') {
        $target .= '/' . rawurlencode($section);
    }

    header('Location: ' . $target, true, 302);
    exit;
}

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function admin_redirect(string $location): never
{
    header('Location: ' . $location);
    exit;
}

function admin_db(): PDO
{
    return scanvault_pdo();
}

function admin_flash(string $type, string $message): void
{
    $_SESSION['scanvault_admin_flash'][] = ['type' => $type, 'message' => $message];
}

/** @return array<int, array{type:string, message:string}> */
function admin_take_flashes(): array
{
    $flashes = $_SESSION['scanvault_admin_flash'] ?? [];
    unset($_SESSION['scanvault_admin_flash']);

    return is_array($flashes) ? $flashes : [];
}

function admin_csrf_token(): string
{
    if (empty($_SESSION['scanvault_admin_csrf']) || !is_string($_SESSION['scanvault_admin_csrf'])) {
        $_SESSION['scanvault_admin_csrf'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['scanvault_admin_csrf'];
}

function admin_csrf_field(): string
{
    return '<input type="hidden" name="csrf_token" value="' . e(admin_csrf_token()) . '">';
}

function admin_require_csrf(): void
{
    $token = isset($_POST['csrf_token']) && is_string($_POST['csrf_token']) ? $_POST['csrf_token'] : '';
    if ($token === '' || !hash_equals(admin_csrf_token(), $token)) {
        http_response_code(403);
        exit('Your session expired. Go back, reload the page and try again.');
    }
}

/** The signed-in admin, or null. */
function admin_user(): ?array
{
    $user = $_SESSION[ADMIN_SESSION_KEY] ?? null;
    if (!is_array($user) || !isset($user['id'], $user['username'])) {
        return null;
    }

    return $user;
}

function admin_require_login(): array
{
    $user = admin_user();
    if ($user === null) {
        admin_flash('error', 'Please sign in to open the dashboard.');
        admin_redirect('login.php');
    }

    return $user;
}

/** True when every table the dashboard needs exists. */
function admin_is_installed(): bool
{
    try {
        $pdo = admin_db();
        foreach (['images', 'contact_messages', 'admin_users', 'site_settings'] as $table) {
            $pdo->query('SELECT 1 FROM ' . $table . ' LIMIT 1');
        }

        return true;
    } catch (Throwable $exception) {
        return false;
    }
}

/** @return array<string, string> */
function admin_setting_defaults(): array
{
    return [
        'site_name' => 'ScanVault',
        'site_tagline' => 'Uploaded images',
        'site_intro' => 'Images added in the admin gallery appear here.',
        'contact_email' => '',
        'contact_phone' => '',
        'contact_address' => '',
    ];
}

/** @return array<string, string> */
function admin_settings(): array
{
    $settings = admin_setting_defaults();

    try {
        $statement = admin_db()->query('SELECT setting_key, setting_value FROM site_settings');
        foreach ($statement->fetchAll() as $row) {
            if (array_key_exists($row['setting_key'], $settings)) {
                $settings[$row['setting_key']] = (string) $row['setting_value'];
            }
        }
    } catch (Throwable $exception) {
        error_log('Admin settings error: ' . $exception->getMessage());
    }

    return $settings;
}

/**
 * Where an image should be loaded from. Images added by URL use that URL
 * directly; uploaded images are served from backend/uploads.
 */
function admin_image_src(array $image): string
{
    $externalUrl = trim((string) ($image['url'] ?? ''));

    return $externalUrl !== ''
        ? $externalUrl
        : '../backend/uploads/' . (string) ($image['stored_name'] ?? '');
}

/** Accept only empty values or absolute http(s) image URLs. */
function admin_image_url_is_valid(string $url): bool
{
    if ($url === '') {
        return true;
    }

    if (!filter_var($url, FILTER_VALIDATE_URL)) {
        return false;
    }

    $scheme = strtolower((string) parse_url($url, PHP_URL_SCHEME));

    return $scheme === 'http' || $scheme === 'https';
}

function admin_unread_count(): int
{
    try {
        return (int) admin_db()
            ->query('SELECT COUNT(*) FROM contact_messages WHERE is_read = 0')
            ->fetchColumn();
    } catch (Throwable $exception) {
        return 0;
    }
}
