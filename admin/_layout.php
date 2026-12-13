<?php

declare(strict_types=1);

/**
 * Shared dashboard chrome: sidebar, top bar and flashes for signed-in pages,
 * and a compact card for the sign-in / setup pages.
 */

/** Small inline SVG icon set, so the dashboard needs no icon library. */
function admin_icon(string $name): string
{
    $paths = [
        'dashboard' => '<rect x="3" y="3" width="7" height="9" rx="1.6"/><rect x="14" y="3" width="7" height="5" rx="1.6"/><rect x="14" y="12" width="7" height="9" rx="1.6"/><rect x="3" y="16" width="7" height="5" rx="1.6"/>',
        'gallery' => '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17.5 4.6-4.6a2 2 0 0 1 2.8 0L20 19"/>',
        'messages' => '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.6 7.2 8.4 6 8.4-6"/>',
        'settings' => '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
        'account' => '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
        'external' => '<path d="M14 4h6v6M20 4l-8 8"/><path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
        'logout' => '<path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H15"/><path d="M10 8l-4 4 4 4M6 12h9"/>',
        'upload' => '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16"/>',
        'image' => '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17.5 4.6-4.6a2 2 0 0 1 2.8 0L20 19"/>',
        'check' => '<path d="m5 12.5 4.5 4.5L19 7"/>',
        'trash' => '<path d="M4 7h16"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
        'arrow' => '<path d="M5 12h14M13 6l6 6-6 6"/>',
        'spark' => '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"/>',
    ];

    if (!isset($paths[$name])) {
        return '';
    }

    return '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"'
        . ' stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        . $paths[$name] . '</svg>';
}

function admin_page_start(string $title, ?array $user, string $active = '', string $subtitle = ''): void
{
    $flashes = admin_take_flashes();
    $navItems = [
        'index.php' => ['label' => 'Dashboard', 'icon' => 'dashboard'],
        'gallery.php' => ['label' => 'Gallery', 'icon' => 'gallery'],
        'messages.php' => ['label' => 'Contact', 'icon' => 'messages'],
        'settings.php' => ['label' => 'Site settings', 'icon' => 'settings'],
        'account.php' => ['label' => 'Account', 'icon' => 'account'],
    ];
    $unread = $user === null ? 0 : admin_unread_count();
    $displayName = $user === null ? '' : (string) ($user['display_name'] ?: $user['username']);
    $initial = $displayName === '' ? 'A' : mb_strtoupper(mb_substr($displayName, 0, 1));
    ?><!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title><?= e($title) ?> · ScanVault Admin</title>
    <link rel="stylesheet" href="assets/admin.css">
  </head>
  <body>
<?php if ($user === null): ?>
    <main class="auth-shell">
      <div class="auth-card">
        <header class="auth-header">
          <a class="brand brand--stacked" href="login.php" aria-label="ScanVault admin console">
            <span class="brand__mark" aria-hidden="true">SV</span>
            <span class="brand__text">
              <strong>ScanVault</strong>
              <small>Admin console</small>
            </span>
          </a>
          <h1><?= e($title) ?></h1>
          <?php if ($subtitle !== ''): ?>
            <p class="auth-sub"><?= e($subtitle) ?></p>
          <?php endif; ?>
        </header>
        <?php foreach ($flashes as $flash): ?>
          <p class="flash flash--<?= e($flash['type']) ?>" role="<?= in_array($flash['type'], ['error', 'warning'], true) ? 'alert' : 'status' ?>"><?= e($flash['message']) ?></p>
        <?php endforeach; ?>
<?php else: ?>
    <div class="admin-shell">
      <aside class="sidebar">
        <a class="brand" href="index.php">
          <span class="brand__mark">SV</span>
          <span class="brand__text">
            <strong>ScanVault</strong>
            <small>Admin console</small>
          </span>
        </a>

        <nav class="admin-nav" aria-label="Admin sections">
          <p class="nav-label">Workspace</p>
          <?php foreach ($navItems as $href => $item): ?>
            <a class="admin-nav__link<?= $active === $href ? ' is-active' : '' ?>" href="<?= e($href) ?>">
              <?= admin_icon($item['icon']) ?>
              <span><?= e($item['label']) ?></span>
              <?php if ($href === 'messages.php' && $unread > 0): ?>
                <span class="admin-nav__badge"><?= (int) $unread ?></span>
              <?php endif; ?>
            </a>
          <?php endforeach; ?>
        </nav>

        <div class="sidebar__foot">
          <a class="site-link" href="<?= e(ADMIN_SITE_URL) ?>" target="_blank" rel="noreferrer">
            <span>
              <strong>ScanVault Site</strong>
            </span>
            <?= admin_icon('external') ?>
          </a>

          <div class="user-chip">
            <span class="avatar"><?= e($initial) ?></span>
            <span class="user-chip__text">
              <strong><?= e($displayName) ?></strong>
              <small>@<?= e((string) $user['username']) ?></small>
            </span>
            <form method="post" action="logout.php">
              <?= admin_csrf_field() ?>
              <button class="icon-btn" type="submit" title="Sign out" aria-label="Sign out">
                <?= admin_icon('logout') ?>
              </button>
            </form>
          </div>
        </div>
      </aside>

      <main class="admin-content">
        <header class="admin-topbar">
          <div>
            <p class="admin-topbar__eyebrow">ScanVault · admin console</p>
            <h1><?= e($title) ?></h1>
          </div>
          <div class="admin-topbar__actions">
            <a class="btn btn--ghost" href="<?= e(ADMIN_SITE_URL) ?>" target="_blank" rel="noreferrer">
              Open site <?= admin_icon('external') ?>
            </a>
          </div>
        </header>
        <?php foreach ($flashes as $flash): ?>
          <p class="flash flash--<?= e($flash['type']) ?>" role="<?= in_array($flash['type'], ['error', 'warning'], true) ? 'alert' : 'status' ?>"><?= e($flash['message']) ?></p>
        <?php endforeach; ?>
<?php endif;
}

function admin_page_end(): void
{
    ?>
<?php if (admin_user() === null): ?>
      </div>
    </main>
<?php else: ?>
      </main>
    </div>
<?php endif; ?>
    <script src="assets/admin.js" defer></script>
  </body>
</html>
<?php
}

/** Renders a friendly page when MySQL is unreachable. */
function admin_database_error(Throwable $exception, string $title = 'Database unavailable'): void
{
    admin_page_start($title, admin_user());
    ?>
      <section class="panel">
        <h2>MySQL is not available</h2>
        <p>The dashboard could not reach the <code>scanvault</code> database.</p>
        <ol class="steps">
          <li>Open the XAMPP Control Panel and start <strong>MySQL</strong> (and Apache).</li>
          <li>If the tables are missing, run the <a href="install.php">installer</a>.</li>
          <li>Reload this page.</li>
        </ol>
        <p class="muted">Details: <?= e($exception->getMessage()) ?></p>
      </section>
    <?php
    admin_page_end();
    exit;
}
