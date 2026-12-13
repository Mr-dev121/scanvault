<?php

declare(strict_types=1);

scanvault_load_environment();

/**
 * Load the project-root .env only for values not already supplied by the
 * hosting environment. The live file is never written by the application.
 */
function scanvault_load_environment(): void
{
    static $loaded = false;
    if ($loaded) {
        return;
    }
    $loaded = true;

    $envFile = dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env';
    if (!is_file($envFile)) {
        return;
    }

    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if (!is_array($lines)) {
        error_log('ScanVault could not read the environment file.');
        return;
    }

    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }

        if (!preg_match('/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/', $line, $matches)) {
            continue;
        }

        $key = $matches[1];
        if (getenv($key) !== false) {
            continue;
        }

        $value = trim($matches[2]);
        if (strlen($value) >= 2 && (
            ($value[0] === '"' && $value[-1] === '"')
            || ($value[0] === "'" && $value[-1] === "'")
        )) {
            $value = substr($value, 1, -1);
        } else {
            $value = preg_replace('/\s+#.*$/', '', $value) ?? $value;
        }

        putenv($key . '=' . $value);
    }
}

function scanvault_session_cookie_options(): array
{
    $sameSite = strtolower((string) (getenv('SCANVAULT_SESSION_SAMESITE') ?: 'lax'));
    if (!in_array($sameSite, ['lax', 'strict', 'none'], true)) {
        $sameSite = 'lax';
    }
    $secureSetting = getenv('SCANVAULT_SESSION_SECURE');
    $secure = $secureSetting === false
        ? (!empty($_SERVER['HTTPS']) && strtolower((string) $_SERVER['HTTPS']) !== 'off')
        : filter_var($secureSetting, FILTER_VALIDATE_BOOLEAN);
    if ($sameSite === 'none') {
        $secure = true;
    }

    return [
        'lifetime' => 0,
        'path' => '/',
        'httponly' => true,
        'secure' => $secure,
        'samesite' => ucfirst($sameSite),
    ];
}

function scanvault_media_url(string $path, string $localPath): string
{
    $backendUrl = trim((string) (getenv('SCANVAULT_BACKEND_URL') ?: ''));
    if ($backendUrl === '') {
        return $localPath;
    }

    return rtrim($backendUrl, '/') . '/' . ltrim($path, '/');
}

/**
 * Database connection settings. XAMPP defaults are used unless the matching
 * environment variable is set.
 */
function scanvault_db_config(): array
{
    $password = getenv('SCANVAULT_DB_PASSWORD');

    return [
        'host' => getenv('SCANVAULT_DB_HOST') ?: '127.0.0.1',
        'name' => getenv('SCANVAULT_DB_NAME') ?: 'scanvault',
        'user' => getenv('SCANVAULT_DB_USER') ?: 'root',
        'password' => $password === false ? '' : $password,
    ];
}

/**
 * Open a PDO connection. Pass false to connect without selecting a database
 * (used by the installer).
 */
function scanvault_pdo(bool $withDatabase = true): PDO
{
    $config = scanvault_db_config();
    $dsn = $withDatabase
        ? sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', $config['host'], $config['name'])
        : sprintf('mysql:host=%s;charset=utf8mb4', $config['host']);

    return new PDO($dsn, $config['user'], $config['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
}


