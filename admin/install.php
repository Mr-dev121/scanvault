<?php

declare(strict_types=1);

require_once __DIR__ . DIRECTORY_SEPARATOR . '_bootstrap.php';
require_once __DIR__ . DIRECTORY_SEPARATOR . '_layout.php';

/*
|--------------------------------------------------------------------------
| Setup / installer
|--------------------------------------------------------------------------
|
| This page prepares MySQL for ScanVault. It is safe to run more than once:
| tables are created only when missing, existing rows are never deleted and
| the admin password is only created for a brand new installation.
|
| The table definitions live in backend/schema.sql — this file just runs them,
| so there is only one place to edit the database structure.
|
*/

/**
 * Create the database, the tables, the first admin account and the default
 * site settings. Returns a list of log lines to show the user.
 *
 * @return array<int, string>
 */
function scanvault_run_setup(): array
{
    $log = [];
    $config = scanvault_db_config();
    $database = $config['name'];

    // The database name is inserted into SQL, so only allow simple names.
    if (!preg_match('/^[A-Za-z0-9_]+$/', $database)) {
        throw new RuntimeException('The database name in backend/config.php may only contain letters, numbers and underscores.');
    }

    // Step 1: create the database and switch to it.
    $pdo = scanvault_pdo(false);
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$database}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `{$database}`");
    $log[] = "Database `{$database}` is ready.";

    // Step 2: run every statement from backend/schema.sql.
    $schemaFile = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'backend' . DIRECTORY_SEPARATOR . 'schema.sql';
    $schema = file_get_contents($schemaFile);
    if ($schema === false) {
        throw new RuntimeException('backend/schema.sql could not be read.');
    }

    $statements = scanvault_sql_statements($schema);
    foreach ($statements as $statement) {
        $pdo->exec($statement);
    }
    $log[] = count($statements) . ' table definition(s) applied from backend/schema.sql.';

    // Step 3: upgrade databases that were created by an older version.
    scanvault_add_missing_columns($pdo, 'images', [
        'url' => 'VARCHAR(1000) NULL',
        'title' => 'VARCHAR(255) NULL',
        'alt_text' => 'VARCHAR(255) NULL',
        'category' => "VARCHAR(20) NOT NULL DEFAULT 'other'",
        'is_visible' => 'TINYINT(1) NOT NULL DEFAULT 1',
        'sort_order' => 'INT NOT NULL DEFAULT 0',
    ], $log);

    scanvault_add_missing_columns($pdo, 'admin_users', [
        'display_name' => 'VARCHAR(120) NULL',
        'must_change_password' => 'TINYINT(1) NOT NULL DEFAULT 0',
        'last_login_at' => 'DATETIME NULL',
    ], $log);

    // Step 4: create the first admin account only when there is none yet.
    $adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($adminCount === 0) {
        $insertAdmin = $pdo->prepare(
            'INSERT INTO admin_users (username, password_hash, display_name, must_change_password)
             VALUES (:username, :password_hash, :display_name, 1)'
        );
        $insertAdmin->execute([
            'username' => 'admin',
            'password_hash' => password_hash('admin123', PASSWORD_DEFAULT),
            'display_name' => 'Administrator',
        ]);
        $log[] = 'Admin account created: username "admin", password "admin123" (change it after signing in).';
    } else {
        $log[] = 'An admin account already exists, so the password was left unchanged.';
    }

    // Step 5: default site settings (existing values are kept).
    $insertSetting = $pdo->prepare(
        'INSERT INTO site_settings (setting_key, setting_value)
         VALUES (:key, :value)
         ON DUPLICATE KEY UPDATE setting_key = setting_key'
    );
    foreach (admin_setting_defaults() as $key => $value) {
        $insertSetting->execute(['key' => $key, 'value' => $value]);
    }
    $log[] = 'Default site settings are in place.';

    return $log;
}

/**
 * Turn a .sql file into single statements.
 *
 * It removes "--" comments (everything after them on a line) and splits the
 * rest on semicolons. The schema only contains simple CREATE TABLE statements,
 * so this is enough and avoids a full SQL parser.
 *
 * @return array<int, string>
 */
function scanvault_sql_statements(string $sql): array
{
    $withoutComments = '';
    foreach (preg_split('/\R/', $sql) ?: [] as $line) {
        $commentStart = strpos($line, '--');
        $withoutComments .= ($commentStart === false ? $line : substr($line, 0, $commentStart)) . "\n";
    }

    $statements = [];
    foreach (explode(';', $withoutComments) as $statement) {
        $statement = trim($statement);
        if ($statement !== '') {
            $statements[] = $statement;
        }
    }

    return $statements;
}

/**
 * Add columns that an older installation does not have yet.
 *
 * @param array<string, string> $columns column name => SQL definition
 * @param array<int, string>    $log
 */
function scanvault_add_missing_columns(PDO $pdo, string $table, array $columns, array &$log): void
{
    $rows = $pdo->query("SHOW COLUMNS FROM `{$table}`")->fetchAll();
    $existing = array_column($rows, 'Field');

    foreach ($columns as $name => $definition) {
        if (!in_array($name, $existing, true)) {
            $pdo->exec("ALTER TABLE `{$table}` ADD COLUMN `{$name}` {$definition}");
            $log[] = "Added the missing column {$table}.{$name}.";
        }
    }
}

if (defined('SCANVAULT_INSTALL_API_ONLY') && SCANVAULT_INSTALL_API_ONLY) {
    return;
}

/*
|--------------------------------------------------------------------------
| Command line: php admin/install.php
|--------------------------------------------------------------------------
*/
if (PHP_SAPI === 'cli') {
    try {
        foreach (scanvault_run_setup() as $line) {
            echo $line . PHP_EOL;
        }
        echo 'Setup finished.' . PHP_EOL;
        exit(0);
    } catch (Throwable $exception) {
        fwrite(STDERR, 'Setup failed: ' . $exception->getMessage() . PHP_EOL);
        exit(1);
    }
}

/*
|--------------------------------------------------------------------------
| Browser: show the setup page / handle the "Run setup" button
|--------------------------------------------------------------------------
*/
$user = admin_user();
$installed = admin_is_installed();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    admin_require_csrf();

    try {
        $lines = scanvault_run_setup();
        admin_flash('success', 'Setup finished. ' . count($lines) . ' step(s) completed.');
    } catch (Throwable $exception) {
        error_log('ScanVault setup failed: ' . $exception->getMessage());
        admin_flash('error', 'Setup failed: ' . $exception->getMessage());
    }

    admin_redirect($user === null ? 'login.php' : 'install.php');
}

if ($installed && $user === null) {
    admin_flash('warning', 'ScanVault is already installed. Sign in first if you want to run setup again.');
    admin_redirect('login.php');
}

admin_page_start('Setup', $user);
?>
      <section class="panel">
        <h2>ScanVault setup</h2>
        <p class="muted">
          This prepares MySQL for the admin panel. It creates the <code>scanvault</code> database,
          the four tables from <code>backend/schema.sql</code>, the default admin account and the
          default site settings.
        </p>
        <p class="muted">It is safe to run again — existing images, messages and accounts are kept.</p>

        <?php if ($installed): ?>
          <p class="flash flash--success" role="status">All tables are present. Run setup again if you changed <code>backend/schema.sql</code>.</p>
        <?php endif; ?>

        <form method="post" class="actions">
          <?= admin_csrf_field() ?>
          <button class="btn" type="submit">Run setup</button>
          <?php if ($installed && $user === null): ?>
            <a class="btn btn--ghost" href="login.php">Go to sign in</a>
          <?php endif; ?>
        </form>
      </section>

      <section class="panel">
        <h2>What setup adds</h2>
        <ul class="steps">
          <li><code>images</code> — gallery photos (uploaded file or image URL).</li>
          <li><code>contact_messages</code> — messages sent from the site contact form.</li>
          <li><code>admin_users</code> — dashboard sign-in accounts.</li>
          <li><code>site_settings</code> — texts and contact details shown on the React site.</li>
        </ul>
        <p class="muted">From the command line you can also run:
          <code>C:\xampp\php\php.exe admin\install.php</code>
        </p>
      </section>
<?php
admin_page_end();
