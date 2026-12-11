<?php

declare(strict_types=1);

require_once __DIR__ . DIRECTORY_SEPARATOR . 'config.php';
require_once __DIR__ . DIRECTORY_SEPARATOR . 'helpers.php';

scanvault_apply_cors(['GET', 'POST']);
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'admin' . DIRECTORY_SEPARATOR . '_bootstrap.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function admin_api_response(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function admin_api_input(): array
{
    $contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
    if (str_contains($contentType, 'application/json')) {
        $input = json_decode((string) file_get_contents('php://input'), true);

        return is_array($input) ? $input : [];
    }

    return $_POST;
}

function admin_api_require_csrf(): void
{
    $headerToken = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    $body = admin_api_input();
    $bodyToken = $body['csrf_token'] ?? '';
    $token = is_string($headerToken) && $headerToken !== '' ? $headerToken : $bodyToken;

    if (!is_string($token) || $token === '' || !hash_equals(admin_csrf_token(), $token)) {
        admin_api_response(403, ['error' => 'Your session expired. Reload the page and try again.']);
    }
}

function admin_api_require_user(): array
{
    $user = admin_user();
    if ($user === null) {
        admin_api_response(401, [
            'error' => 'Please sign in to continue.',
            'code' => 'unauthorized',
        ]);
    }

    return $user;
}

function admin_api_default_account_in_use(): bool
{
    try {
        return (int) admin_db()
            ->query('SELECT COUNT(*) FROM admin_users WHERE must_change_password = 1')
            ->fetchColumn() > 0;
    } catch (Throwable $exception) {
        error_log('Admin default-account status check failed: ' . $exception->getMessage());

        return false;
    }
}

function admin_api_image(array $image): array
{
    $externalUrl = trim((string) ($image['url'] ?? ''));
    $scriptDirectory = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/scanvault/backend/admin-api.php')), '/');
    $baseDirectory = dirname($scriptDirectory);

    $image['id'] = (int) $image['id'];
    $image['file_size'] = (int) $image['file_size'];
    $image['is_visible'] = (int) $image['is_visible'];
    $image['sort_order'] = (int) $image['sort_order'];
    $localImageUrl = $baseDirectory . '/backend/uploads/' . rawurlencode((string) $image['stored_name']);
    $image['image_url'] = $externalUrl !== ''
        ? $externalUrl
        : scanvault_media_url('uploads/' . rawurlencode((string) $image['stored_name']), $localImageUrl);

    return $image;
}

function admin_api_read_json(string $action, array $user): never
{
    $pdo = admin_db();

    if ($action === 'session') {
        admin_api_response(200, [
            'authenticated' => true,
            'user' => $user,
            'csrfToken' => admin_csrf_token(),
            'siteUrl' => ADMIN_SITE_URL,
        ]);
    }

    if ($action === 'dashboard') {
        $stats = [
            'images' => (int) $pdo->query('SELECT COUNT(*) FROM images')->fetchColumn(),
            'visible' => (int) $pdo->query('SELECT COUNT(*) FROM images WHERE is_visible = 1')->fetchColumn(),
            'messages' => (int) $pdo->query('SELECT COUNT(*) FROM contact_messages')->fetchColumn(),
            'unread' => (int) $pdo->query('SELECT COUNT(*) FROM contact_messages WHERE is_read = 0')->fetchColumn(),
        ];
        $messages = $pdo->query(
            'SELECT id, name, email, subject, message, is_read, created_at
             FROM contact_messages ORDER BY created_at DESC, id DESC LIMIT 4'
        )->fetchAll();
        $images = $pdo->query(
            'SELECT id, original_name, title, alt_text, category, stored_name, url, is_visible, sort_order, file_size, created_at
             FROM images ORDER BY created_at DESC, id DESC LIMIT 4'
        )->fetchAll();

        admin_api_response(200, [
            'stats' => $stats,
            'messages' => $messages,
            'images' => array_map('admin_api_image', $images),
            'settings' => admin_settings(),
        ]);
    }

    if ($action === 'images') {
        $images = $pdo->query(
            'SELECT id, original_name, title, alt_text, category, stored_name, url, is_visible, sort_order, file_size, created_at
             FROM images ORDER BY sort_order ASC, created_at DESC, id DESC'
        )->fetchAll();
        admin_api_response(200, ['images' => array_map('admin_api_image', $images)]);
    }

    if ($action === 'messages') {
        $filter = ($_GET['filter'] ?? '') === 'unread' ? 'unread' : 'all';
        $total = (int) $pdo->query('SELECT COUNT(*) FROM contact_messages')->fetchColumn();
        $unread = (int) $pdo->query('SELECT COUNT(*) FROM contact_messages WHERE is_read = 0')->fetchColumn();
        $sql = 'SELECT id, name, email, phone, subject, message, is_read, ip_address, created_at FROM contact_messages';
        if ($filter === 'unread') {
            $sql .= ' WHERE is_read = 0';
        }
        $sql .= ' ORDER BY created_at DESC, id DESC LIMIT 200';
        admin_api_response(200, [
            'messages' => $pdo->query($sql)->fetchAll(),
            'total' => $total,
            'unread' => $unread,
            'filter' => $filter,
        ]);
    }

    if ($action === 'message') {
        $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
        if (!$id || $id < 1) {
            admin_api_response(422, ['error' => 'Choose a valid contact message.']);
        }
        $statement = $pdo->prepare(
            'SELECT id, name, email, phone, subject, message, is_read, ip_address, created_at
             FROM contact_messages WHERE id = :id LIMIT 1'
        );
        $statement->execute(['id' => $id]);
        $message = $statement->fetch();
        if (!is_array($message)) {
            admin_api_response(404, ['error' => 'That contact message was not found.']);
        }
        if ((int) $message['is_read'] === 0) {
            $markRead = $pdo->prepare('UPDATE contact_messages SET is_read = 1 WHERE id = :id');
            $markRead->execute(['id' => $id]);
            $message['is_read'] = 1;
        }
        admin_api_response(200, ['message' => $message]);
    }

    if ($action === 'settings') {
        admin_api_response(200, ['settings' => admin_settings()]);
    }

    if ($action === 'account') {
        $statement = $pdo->prepare(
            'SELECT username, display_name, must_change_password, last_login_at, created_at
             FROM admin_users WHERE id = :id LIMIT 1'
        );
        $statement->execute(['id' => (int) $user['id']]);
        $account = $statement->fetch();
        if (!is_array($account)) {
            admin_api_response(404, ['error' => 'The admin account was not found.']);
        }
        admin_api_response(200, ['account' => $account]);
    }

    admin_api_response(404, ['error' => 'Unknown admin API action.']);
}

function admin_api_write(string $action, array $user, array $input): never
{
    if ($action === 'logout') {
        admin_api_require_csrf();
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', [
                'expires' => time() - 42000,
                'path' => $params['path'],
                'domain' => $params['domain'],
                'secure' => (bool) $params['secure'],
                'httponly' => true,
                'samesite' => $params['samesite'] ?? 'Lax',
            ]);
        }
        session_destroy();
        admin_api_response(200, ['success' => true]);
    }

    admin_api_require_csrf();
    $pdo = admin_db();

    if ($action === 'upload') {
        $names = $_FILES['images']['name'] ?? null;
        if (!is_array($names) || $names === []) {
            admin_api_response(422, ['error' => 'Choose at least one image to upload.']);
        }
        $saved = 0;
        $firstError = '';
        $category = scanvault_image_category((string) ($input['category'] ?? 'other'));
        foreach ($names as $index => $name) {
            $file = [
                'name' => (string) $name,
                'tmp_name' => (string) ($_FILES['images']['tmp_name'][$index] ?? ''),
                'error' => (int) ($_FILES['images']['error'][$index] ?? UPLOAD_ERR_NO_FILE),
                'size' => (int) ($_FILES['images']['size'][$index] ?? 0),
            ];
            $result = scanvault_save_uploaded_image($file, null, $category);
            if (isset($result['error'])) {
                $firstError = $firstError !== '' ? $firstError : $result['error'];
            } else {
                $saved++;
            }
        }
        if ($saved === 0) {
            admin_api_response(422, ['error' => $firstError !== '' ? $firstError : 'The images could not be uploaded.']);
        }
        admin_api_response(200, [
            'success' => true,
            'saved' => $saved,
            'warning' => $firstError,
        ]);
    }

    if ($action === 'add_url') {
        $url = trim((string) ($input['url'] ?? ''));
        if ($url === '' || !admin_image_url_is_valid($url)) {
            admin_api_response(422, ['error' => 'Enter a full image URL beginning with http:// or https://.']);
        }
        $title = trim((string) ($input['title'] ?? ''));
        $altText = trim((string) ($input['alt_text'] ?? ''));
        $statement = $pdo->prepare(
            'INSERT INTO images (original_name, stored_name, url, title, alt_text, category, mime_type, file_size)
             VALUES (:original_name, :stored_name, :url, :title, :alt_text, :category, :mime_type, 0)'
        );
        $statement->execute([
            'original_name' => $title !== '' ? mb_substr($title, 0, 255) : mb_substr(basename((string) parse_url($url, PHP_URL_PATH)), 0, 255),
            'stored_name' => 'url-' . bin2hex(random_bytes(10)),
            'url' => mb_substr($url, 0, 1000),
            'title' => $title === '' ? null : mb_substr($title, 0, 255),
            'alt_text' => $altText === '' ? null : mb_substr($altText, 0, 255),
            'category' => scanvault_image_category((string) ($input['category'] ?? 'other')),
            'mime_type' => 'image/url',
        ]);
        admin_api_response(201, ['success' => true]);
    }

    if ($action === 'update_image') {
        $id = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);
        $url = trim((string) ($input['url'] ?? ''));
        if (!$id || $id < 1) {
            admin_api_response(422, ['error' => 'Choose a valid image.']);
        }
        if (!admin_image_url_is_valid($url)) {
            admin_api_response(422, ['error' => 'Use an empty URL or a full http:// or https:// image URL.']);
        }
        $statement = $pdo->prepare(
            'UPDATE images
             SET title = :title, alt_text = :alt_text, url = :url, category = :category,
                 is_visible = :is_visible, sort_order = :sort_order
             WHERE id = :id'
        );
        $statement->execute([
            'title' => trim((string) ($input['title'] ?? '')) === '' ? null : mb_substr(trim((string) $input['title']), 0, 255),
            'alt_text' => trim((string) ($input['alt_text'] ?? '')) === '' ? null : mb_substr(trim((string) $input['alt_text']), 0, 255),
            'url' => $url === '' ? null : mb_substr($url, 0, 1000),
            'category' => scanvault_image_category((string) ($input['category'] ?? 'other')),
            'is_visible' => !empty($input['is_visible']) ? 1 : 0,
            'sort_order' => max(-100000, min(100000, (int) ($input['sort_order'] ?? 0))),
            'id' => $id,
        ]);
        admin_api_response(200, ['success' => true]);
    }

    if ($action === 'delete_image') {
        $id = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);
        if (!$id || $id < 1) {
            admin_api_response(422, ['error' => 'Choose a valid image.']);
        }
        $statement = $pdo->prepare('SELECT stored_name, url FROM images WHERE id = :id');
        $statement->execute(['id' => $id]);
        $image = $statement->fetch();
        if (!is_array($image)) {
            admin_api_response(404, ['error' => 'That image was not found.']);
        }
        if (trim((string) ($image['url'] ?? '')) === '' && (string) $image['stored_name'] !== '') {
            $filePath = __DIR__ . DIRECTORY_SEPARATOR . 'uploads'
                . DIRECTORY_SEPARATOR . basename((string) $image['stored_name']);
            if (is_file($filePath) && !unlink($filePath)) {
                error_log('Admin could not remove uploaded image file: ' . $filePath);
            }
        }
        $delete = $pdo->prepare('DELETE FROM images WHERE id = :id');
        $delete->execute(['id' => $id]);
        admin_api_response(200, ['success' => true]);
    }

    if ($action === 'message_action') {
        $messageAction = (string) ($input['message_action'] ?? '');
        $id = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);
        if ($messageAction === 'mark_all_read') {
            $pdo->exec('UPDATE contact_messages SET is_read = 1 WHERE is_read = 0');
            admin_api_response(200, ['success' => true]);
        }
        if (!$id || $id < 1) {
            admin_api_response(422, ['error' => 'Choose a valid contact message.']);
        }
        if ($messageAction === 'mark_read' || $messageAction === 'mark_unread') {
            $statement = $pdo->prepare('UPDATE contact_messages SET is_read = :is_read WHERE id = :id');
            $statement->execute(['is_read' => $messageAction === 'mark_read' ? 1 : 0, 'id' => $id]);
            admin_api_response(200, ['success' => true]);
        }
        if ($messageAction === 'delete') {
            $statement = $pdo->prepare('DELETE FROM contact_messages WHERE id = :id');
            $statement->execute(['id' => $id]);
            admin_api_response(200, ['success' => true]);
        }
        admin_api_response(422, ['error' => 'Unknown contact message action.']);
    }

    if ($action === 'save_settings') {
        $limits = [
            'site_name' => 120,
            'site_tagline' => 180,
            'site_intro' => 500,
            'contact_email' => 180,
            'contact_phone' => 60,
            'contact_address' => 255,
        ];
        $values = [];
        $errors = [];
        foreach ($limits as $key => $limit) {
            $value = trim((string) ($input[$key] ?? ''));
            if (mb_strlen($value) > $limit) {
                $errors[$key] = 'This value is too long.';
            }
            $values[$key] = mb_substr($value, 0, $limit);
        }
        if ($values['site_name'] === '') {
            $errors['site_name'] = 'Site name is required.';
        }
        if ($values['contact_email'] !== '' && !filter_var($values['contact_email'], FILTER_VALIDATE_EMAIL)) {
            $errors['contact_email'] = 'Enter a valid email address.';
        }
        if ($errors !== []) {
            admin_api_response(422, ['error' => 'Please correct the highlighted settings.', 'errors' => $errors]);
        }
        $statement = $pdo->prepare(
            'INSERT INTO site_settings (setting_key, setting_value)
             VALUES (:setting_key, :setting_value)
             ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)'
        );
        foreach ($values as $key => $value) {
            $statement->execute(['setting_key' => $key, 'setting_value' => $value]);
        }
        admin_api_response(200, ['success' => true]);
    }

    if ($action === 'save_profile') {
        $displayName = mb_substr(trim((string) ($input['display_name'] ?? '')), 0, 120);
        $statement = $pdo->prepare('UPDATE admin_users SET display_name = :display_name WHERE id = :id');
        $statement->execute([
            'display_name' => $displayName === '' ? null : $displayName,
            'id' => (int) $user['id'],
        ]);
        $_SESSION[ADMIN_SESSION_KEY]['display_name'] = $displayName;
        admin_api_response(200, ['success' => true]);
    }

    if ($action === 'change_password') {
        $currentPassword = (string) ($input['current_password'] ?? '');
        $newPassword = (string) ($input['new_password'] ?? '');
        $confirmPassword = (string) ($input['confirm_password'] ?? '');
        $statement = $pdo->prepare('SELECT password_hash FROM admin_users WHERE id = :id');
        $statement->execute(['id' => (int) $user['id']]);
        $currentHash = $statement->fetchColumn();
        if (!is_string($currentHash) || !password_verify($currentPassword, $currentHash)) {
            admin_api_response(422, ['error' => 'Your current password is incorrect.']);
        }
        if (mb_strlen($newPassword) < 8) {
            admin_api_response(422, ['error' => 'The new password must be at least 8 characters.']);
        }
        if ($newPassword !== $confirmPassword) {
            admin_api_response(422, ['error' => 'The new passwords do not match.']);
        }
        if ($newPassword === $currentPassword) {
            admin_api_response(422, ['error' => 'Choose a password different from the current one.']);
        }
        $update = $pdo->prepare(
            'UPDATE admin_users SET password_hash = :password_hash, must_change_password = 0 WHERE id = :id'
        );
        $update->execute([
            'password_hash' => password_hash($newPassword, PASSWORD_DEFAULT),
            'id' => (int) $user['id'],
        ]);
        $_SESSION[ADMIN_SESSION_KEY]['must_change_password'] = false;
        admin_api_response(200, ['success' => true]);
    }

    admin_api_response(404, ['error' => 'Unknown admin API action.']);
}

$action = trim((string) ($_GET['action'] ?? ''));
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));

try {
    if ($action === 'session' && $method === 'GET') {
        $user = admin_user();
        $installed = admin_is_installed();
        if ($user === null) {
            admin_api_response(200, [
                'authenticated' => false,
                'csrfToken' => admin_csrf_token(),
                'siteUrl' => ADMIN_SITE_URL,
                'installUrl' => ADMIN_INSTALL_URL,
                'installed' => $installed,
                'showDefaultAccount' => $installed && admin_api_default_account_in_use(),
                'unread' => $installed ? admin_unread_count() : 0,
            ]);
        }
        admin_api_response(200, [
            'authenticated' => true,
            'user' => $user,
            'csrfToken' => admin_csrf_token(),
            'siteUrl' => ADMIN_SITE_URL,
            'installUrl' => ADMIN_INSTALL_URL,
            'installed' => $installed,
            'showDefaultAccount' => false,
            'unread' => $installed ? admin_unread_count() : 0,
        ]);
    }

    if ($action === 'install' && $method === 'GET') {
        admin_api_response(200, ['installed' => admin_is_installed()]);
    }

    if ($action === 'install' && $method === 'POST') {
        admin_api_require_csrf();
        if (admin_is_installed() && admin_user() === null) {
            admin_api_response(403, ['error' => 'Sign in before running setup on an installed site.']);
        }

        define('SCANVAULT_INSTALL_API_ONLY', true);
        require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'admin' . DIRECTORY_SEPARATOR . 'install.php';

        try {
            $log = scanvault_run_setup();
        } catch (Throwable $exception) {
            error_log('ScanVault API setup failed: ' . $exception->getMessage());
            admin_api_response(500, [
                'error' => 'Database setup failed. Check the PHP and MySQL services and configuration.',
            ]);
        }

        admin_api_response(200, [
            'success' => true,
            'message' => 'Setup finished.',
            'log' => $log,
        ]);
    }

    if ($action === 'login' && $method === 'POST') {
        admin_api_require_csrf();
        if (!admin_is_installed()) {
            admin_api_response(503, ['error' => 'Admin database tables are unavailable. Make sure MySQL is running and run the installer if this is a new setup.']);
        }
        $input = admin_api_input();
        $username = trim((string) ($input['username'] ?? ''));
        $password = (string) ($input['password'] ?? '');
        $now = time();
        $attempts = $_SESSION['scanvault_login_attempts'] ?? ['count' => 0, 'first' => $now];
        if (!is_array($attempts) || !isset($attempts['count'], $attempts['first'])) {
            $attempts = ['count' => 0, 'first' => $now];
        }
        if ($now - (int) $attempts['first'] >= 60) {
            $attempts = ['count' => 0, 'first' => $now];
        }
        if ((int) $attempts['count'] >= 5 && $now - (int) $attempts['first'] < 60) {
            admin_api_response(429, ['error' => 'Too many sign-in attempts. Wait about a minute and try again.']);
        }
        $statement = admin_db()->prepare(
            'SELECT id, username, password_hash, display_name, must_change_password
             FROM admin_users WHERE username = :username LIMIT 1'
        );
        $statement->execute(['username' => $username]);
        $row = $statement->fetch();
        if (is_array($row) && password_verify($password, (string) $row['password_hash'])) {
            session_regenerate_id(true);
            unset($_SESSION['scanvault_login_attempts']);
            $_SESSION[ADMIN_SESSION_KEY] = [
                'id' => (int) $row['id'],
                'username' => (string) $row['username'],
                'display_name' => (string) ($row['display_name'] ?? ''),
                'must_change_password' => (int) $row['must_change_password'] === 1,
            ];
            try {
                $update = admin_db()->prepare('UPDATE admin_users SET last_login_at = NOW() WHERE id = :id');
                $update->execute(['id' => (int) $row['id']]);
            } catch (Throwable $exception) {
                error_log('Admin last-login update failed: ' . $exception->getMessage());
            }
            admin_api_response(200, [
                'authenticated' => true,
                'user' => $_SESSION[ADMIN_SESSION_KEY],
                'csrfToken' => admin_csrf_token(),
            ]);
        }
        if ((int) $attempts['count'] === 0) {
            $attempts['first'] = $now;
        }
        $_SESSION['scanvault_login_attempts'] = [
            'count' => (int) $attempts['count'] + 1,
            'first' => (int) $attempts['first'],
        ];
        admin_api_response(401, ['error' => 'Incorrect username or password.']);
    }

    if ($method === 'GET') {
        admin_api_read_json($action, admin_api_require_user());
    }
    if ($method === 'POST') {
        $user = $action === 'logout' ? admin_user() : admin_api_require_user();
        if ($action !== 'logout' && $user === null) {
            admin_api_response(401, ['error' => 'Please sign in to continue.']);
        }
        admin_api_write($action, $user ?? [], admin_api_input());
    }

    header('Allow: GET, POST');
    admin_api_response(405, ['error' => 'Only GET and POST requests are accepted.']);
} catch (Throwable $exception) {
    error_log('Admin API error (' . $action . '): ' . $exception->getMessage());
    admin_api_response(500, ['error' => 'The admin request could not be completed. Check the PHP and MySQL services, then try again.']);
}
