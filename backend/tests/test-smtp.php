<?php

declare(strict_types=1);

/**
 * Test Gmail SMTP connection and send a test email.
 * Sends a real email. Run manually: php backend/tests/test-smtp.php [recipient-email]
 */

require_once dirname(__DIR__) . DIRECTORY_SEPARATOR . 'mail' . DIRECTORY_SEPARATOR . 'bootstrap.php';

$config = scanvault_mail_config();

echo "=== ScanVault SMTP Configuration Test ===\n\n";
echo "Transport: " . $config['transport'] . "\n";
echo "Site Name: " . $config['site_name'] . "\n";
echo "Company Name: " . $config['company_name'] . "\n";
echo "From Email: " . $config['from_email'] . "\n";
echo "From Name: " . $config['from_name'] . "\n";
echo "Admin Email: " . $config['admin_email'] . "\n\n";

if ($config['transport'] === 'smtp') {
    $smtp = $config['smtp'];
    echo "SMTP Host: " . $smtp['host'] . "\n";
    echo "SMTP Port: " . $smtp['port'] . "\n";
    echo "SMTP Secure: " . $smtp['secure'] . "\n";
    echo "SMTP User: " . $smtp['user'] . "\n";
    echo "SMTP Password: " . (strlen($smtp['password']) > 0 ? str_repeat('*', min(8, strlen($smtp['password']))) . ' (' . strlen($smtp['password']) . ' chars)' : 'NOT SET') . "\n";
    echo "SMTP Timeout: " . $smtp['timeout'] . "s\n\n";
} else {
    echo "WARNING: SMTP not configured. Transport is '" . $config['transport'] . "'\n";
    echo "Set SCANVAULT_SMTP_HOST and SCANVAULT_SMTP_USER environment variables.\n\n";
    exit(1);
}

echo "=== Testing SMTP Connection ===\n\n";

$mailer = new ScanVaultMailer($config);

// Get recipient from command line arg or use admin email
$testEmail = $argv[1] ?? $config['admin_email'];

echo "Sending test email to: $testEmail ...\n";

$result = $mailer->send([
    'to' => $testEmail,
    'to_name' => 'Test Recipient',
    'subject' => 'ScanVault SMTP Test - ' . date('Y-m-d H:i:s'),
    'html' => '
        <h2>SMTP Test Successful!</h2>
        <p>This is a test email from ScanVault to verify Gmail SMTP configuration.</p>
        <p><strong>Configuration:</strong></p>
        <ul>
            <li>Host: ' . $config['smtp']['host'] . '</li>
            <li>Port: ' . $config['smtp']['port'] . '</li>
            <li>Secure: ' . $config['smtp']['secure'] . '</li>
            <li>User: ' . $config['smtp']['user'] . '</li>
        </ul>
        <p>Sent at: ' . date('Y-m-d H:i:s') . '</p>
    ',
    'text' => "SMTP Test Successful!\n\nThis is a test email from ScanVault to verify Gmail SMTP configuration.\n\nSent at: " . date('Y-m-d H:i:s') . "\n",
]);

echo "\n=== Result ===\n";
echo "Status: " . $result['status'] . "\n";
echo "Transport: " . $result['transport'] . "\n";

if ($result['ok']) {
    echo "\n✅ SUCCESS: Test email sent successfully!\n";
    if (isset($result['path'])) {
        echo "Captured to: " . $result['path'] . "\n";
    }
    echo "Check the recipient inbox (and spam folder).\n";
} else {
    echo "\n❌ FAILED: " . ($result['error'] ?? 'Unknown error') . "\n";
    echo "\nCommon fixes:\n";
    echo "1. Verify 2FA is enabled on Gmail\n";
    echo "2. Use App Password (not regular password)\n";
    echo "3. Check SCANVAULT_SMTP_PASSWORD in .env\n";
    echo "4. Allow 'Less secure apps' if not using App Password\n";
    echo "5. Check firewall/antivirus not blocking port 587\n";
}

echo "\nLog file: " . $config['log_file'] . "\n";