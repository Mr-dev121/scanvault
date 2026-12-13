<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli' || getenv('SCANVAULT_TEST_ALLOW_WRITES') !== '1') {
    fwrite(STDERR, "Run this test only from CLI with SCANVAULT_TEST_ALLOW_WRITES=1; it inserts a database message.\n");
    exit(1);
}

putenv('SCANVAULT_MAIL_TRANSPORT=file');

require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'config.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'helpers.php';
require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'mail' . DIRECTORY_SEPARATOR . 'bootstrap.php';

// Simulate contact form submission
$_SERVER['REQUEST_METHOD'] = 'POST';
$_POST = [
    'name' => 'Test User',
    'email' => 'test@example.invalid',
    'phone' => '',
    'subject' => 'Test from contact form',
    'message' => 'This is a test message submitted via the contact form to verify email delivery works.',
    'website' => '',  // Honeypot
];

include dirname(__DIR__) . DIRECTORY_SEPARATOR . 'contact.php';