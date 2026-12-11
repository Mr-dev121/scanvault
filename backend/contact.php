<?php

declare(strict_types=1);

require_once __DIR__ . DIRECTORY_SEPARATOR . 'helpers.php';
require_once __DIR__ . DIRECTORY_SEPARATOR . 'config.php';
scanvault_apply_cors(['POST']);
require_once __DIR__ . DIRECTORY_SEPARATOR . 'mail' . DIRECTORY_SEPARATOR . 'bootstrap.php';

scanvault_only_method('POST');

$data = scanvault_request_body();

// Honeypot: pretend it worked so bots do not learn anything.
if (trim((string) ($data['website'] ?? '')) !== '') {
    scanvault_json(201, ['message' => 'Thanks! Your message has been sent.']);
}

$name = trim((string) ($data['name'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$phone = trim((string) ($data['phone'] ?? ''));
$subject = trim((string) ($data['subject'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));

// Validate every field and collect one error message per field.
$errors = [];
if (mb_strlen($name) < 2 || mb_strlen($name) > 120) {
    $errors['name'] = 'Enter your name (2 to 120 characters).';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 180) {
    $errors['email'] = 'Enter a valid email address.';
}
if ($phone !== '' && mb_strlen($phone) > 40) {
    $errors['phone'] = 'The phone number is too long.';
}
if (mb_strlen($subject) > 180) {
    $errors['subject'] = 'The subject must be 180 characters or fewer.';
}
if (mb_strlen($message) < 5 || mb_strlen($message) > 5000) {
    $errors['message'] = 'Enter a message between 5 and 5000 characters.';
}

if ($errors !== []) {
    scanvault_json(422, [
        'error' => 'Please check the highlighted fields.',
        'errors' => $errors,
    ]);
}

// Simple spam guard: at most five messages per ten minutes per browser.
session_name('scanvault_contact');
session_set_cookie_params(scanvault_session_cookie_options());
session_start();

$now = time();
$recent = [];
foreach ((array) ($_SESSION['scanvault_contact_times'] ?? []) as $time) {
    if (is_int($time) && $time > $now - 600) {
        $recent[] = $time;
    }
}

if (count($recent) >= 5) {
    scanvault_json(429, ['error' => 'You have sent several messages. Please try again in a few minutes.']);
}

$createdAt = date('Y-m-d H:i:s');

try {
    $pdo = scanvault_pdo();
    $statement = $pdo->prepare(
        'INSERT INTO contact_messages (name, email, phone, subject, message, ip_address)
         VALUES (:name, :email, :phone, :subject, :message, :ip_address)'
    );
    $statement->execute([
        'name' => $name,
        'email' => $email,
        'phone' => $phone === '' ? null : $phone,
        'subject' => $subject === '' ? null : $subject,
        'message' => $message,
        'ip_address' => $_SERVER['REMOTE_ADDR'] ?? null,
    ]);

    $messageId = (int) $pdo->lastInsertId();
} catch (PDOException $exception) {
    error_log('Contact message database error: ' . $exception->getMessage());
    scanvault_json(500, ['error' => 'Your message could not be saved right now. Please try again later.']);
}

$reference = 'SV-' . date('Ymd') . '-' . str_pad((string) $messageId, 4, '0', STR_PAD_LEFT);
$submission = [
    'id' => $messageId,
    'reference' => $reference,
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'subject' => $subject !== '' ? $subject : 'General enquiry',
    'message' => $message,
    'created_at' => date(DATE_ATOM, strtotime($createdAt) ?: time()),
];

// Queue email for background sending (non-blocking)
$mailConfig = scanvault_mail_config();
$adminUrl = (string) $mailConfig['admin_url'] . 'messages.php?view=' . $messageId;
$queueDir = $mailConfig['outbox_dir'] . DIRECTORY_SEPARATOR . 'queue';
if (!is_dir($queueDir) && !@mkdir($queueDir, 0775, true) && !is_dir($queueDir)) {
    error_log('Could not create email queue directory');
} else {
    $queueFile = $queueDir . DIRECTORY_SEPARATOR . $reference . '.json';
    $queueData = json_encode([
        'submission' => $submission,
        'admin_url' => $adminUrl,
        'created_at' => date(DATE_ATOM),
    ]);
    if (@file_put_contents($queueFile, $queueData, LOCK_EX) !== false) {
        // The visitor gets the reply first; mail is delivered after the response
        // has been flushed, so no cron job is needed to send email.
        register_shutdown_function('scanvault_drain_email_queue_after_response');
    }
}

$recent[] = $now;
$_SESSION['scanvault_contact_times'] = $recent;

// Return immediately - email will be sent by background worker
scanvault_json(201, [
    'message' => 'Thank you! Your message has been received.',
    'submission' => [
        'reference' => $reference,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'subject' => $submission['subject'],
        'created_at' => $submission['created_at'],
    ],
    'notifications' => [
        'user' => ['status' => 'queued', 'transport' => 'background'],
        'transport' => 'background',
    ],
]);
