<?php

declare(strict_types=1);


/**
 * Send a JSON response and stop the script.
 *
 * Example: scanvault_json(200, ['images' => $images]);
 */
function scanvault_json(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');

    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

/**
 * Allow same-origin requests and explicitly configured browser origins.
 * Cross-origin admin sessions require HTTPS and SameSite=None cookies.
 *
 * @param array<int, string> $methods
 */
function scanvault_apply_cors(array $methods = ['GET', 'POST']): void
{
    $configured = array_filter(array_map(
        static fn (string $origin): string => rtrim(trim($origin), '/'),
        explode(',', (string) (getenv('SCANVAULT_ALLOWED_ORIGINS') ?: ''))
    ));
    $allowedOrigins = array_values(array_unique(array_merge([
        'http://localhost:5173',
        'http://127.0.0.1:5173',
    ], $configured)));

    $origin = trim((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
    if ($origin !== '') {
        $normalizedOrigin = rtrim($origin, '/');
        if (!in_array($normalizedOrigin, $allowedOrigins, true)) {
            scanvault_json(403, ['error' => 'This origin is not allowed to use the API.']);
        }

        header('Access-Control-Allow-Origin: ' . $normalizedOrigin);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    }

    if (strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET')) !== 'OPTIONS') {
        return;
    }

    $requestedMethod = strtoupper((string) ($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD'] ?? ''));
    if ($requestedMethod === '' || !in_array($requestedMethod, $methods, true)) {
        scanvault_json(405, ['error' => 'This request method is not allowed.']);
    }

    $allowedHeaders = ['accept', 'content-type', 'x-csrf-token'];
    $requestedHeaders = array_filter(array_map(
        static fn (string $header): string => strtolower(trim($header)),
        explode(',', (string) ($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS'] ?? ''))
    ));
    if (array_diff($requestedHeaders, $allowedHeaders) !== []) {
        scanvault_json(403, ['error' => 'This request header is not allowed.']);
    }

    header('Access-Control-Allow-Methods: ' . implode(', ', $methods));
    header('Access-Control-Allow-Headers: Accept, Content-Type, X-CSRF-Token');
    header('Access-Control-Max-Age: 600');
    http_response_code(204);
    exit;
}

/**
 * Allow only one HTTP method. Anything else gets a clear 405 answer.
 *
 * Example: scanvault_only_method('GET');
 */
function scanvault_only_method(string $method): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== $method) {
        header('Allow: ' . $method);
        scanvault_json(405, ['error' => 'Only ' . $method . ' requests are accepted.']);
    }
}

/**
 * Read the request body as an array.
 *
 * React sends JSON, a normal HTML form sends $_POST, so support both.
 */
function scanvault_request_body(): array
{
    $raw = file_get_contents('php://input');
    $json = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;

    return is_array($json) ? $json : $_POST;
}
