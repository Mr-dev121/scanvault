<?php

declare(strict_types=1);

/**
 * Background email queue processor.
 *
 * Not required on normal installs: contact.php drains the queue right after it
 * replies to the visitor. Keep this script for hosts where that request ends
 * early, or schedule it as a safety net:
 *   * * * * * php /path/to/process-email-queue.php
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/mail/bootstrap.php';

$summary = scanvault_process_email_queue(50);

error_log(sprintf(
    'Email queue: %d sent, %d failed%s',
    $summary['sent'],
    $summary['failed'],
    $summary['skipped'] ? ' (another worker was already running)' : ''
));