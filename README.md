# ScanVault — React site + PHP/MySQL admin

ScanVault has three parts, each in its own folder:

| Folder | What it is | Language |
|--------|------------|----------|
| `frontend/` | The public website and admin UI (React + Vite) | JSX / CSS |
| `backend/` | Public and authenticated JSON APIs, database access and uploads | PHP |
| `admin/` | Setup installer, session helpers and redirects for old PHP page URLs | PHP |

```
scanvault/
├── frontend/            # Public website + admin UI (React)
│   ├── src/             # public pages, admin modules, services, styles
│   ├── public/          # favicon, real screenshots, videos
│   ├── scripts/         # docs PDF, presentation, team sync, smoke test
│   ├── dist/            # built site (npm run build)
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/             # ALL API code (PHP) — no site markup
│   ├── config.php       # DB settings + scanvault_pdo()
│   ├── helpers.php      # JSON, method and allowlisted CORS helpers
│   ├── admin-api.php    # authenticated admin JSON API
│   ├── images.php       # GET  visible gallery images (JSON)
│   ├── contact.php      # POST contact messages (JSON)
│   ├── site.php         # GET  public site settings (JSON)
│   ├── image-upload.php # file checks used by the admin gallery
│   ├── schema.sql       # the 4 MySQL tables (single source of truth)
│   ├── tests/           # guarded contact and manual SMTP integration tests
│   └── uploads/         # stored image files (+ .htaccess)
│
├── admin/               # Admin API + setup installer (PHP)
│   ├── install.php      # one-time setup: database, tables, admin, settings
│   ├── api.php          # compatibility alias to backend/admin-api.php
│   ├── index.php        # redirects to the React admin
│   └── _bootstrap.php   # DB, session and CSRF helpers
│
├── docs/                # complete beginner guide (.html + .pdf)
└── README.md            # this file
```

The public website and admin UI share one React app; the admin is at `/admin`.
PHP handles the authenticated JSON API,
database reads/writes and image uploads. The public React gallery remains read-only.

## Quick start (XAMPP)

1. Start **Apache** and **MySQL** in the XAMPP Control Panel.
2. Start the React app from `frontend/`:

   ```sh
   cd frontend
   npm install
   npm run dev
   ```

3. Open <http://localhost:5173/admin/setup> and click **Run setup**. This creates the
   `scanvault` database, tables, default admin and settings; existing data is kept.
   The old PHP installer at <http://localhost/scanvault/admin/install.php> remains available.
4. Sign in at <http://localhost:5173/admin>:

   | Username | Password   |
   |----------|------------|
   | `admin`  | `admin123` |

5. **Change the password immediately** on the Account page after first sign-in.
   Open <http://localhost:5173> for the public site. Vite forwards the `/api/v1/*`
   requests to Apache's PHP endpoints.

   Keep the Vite terminal open while developing. Set the PHP and Vite environment variables
   documented below when the React and API hosts differ.

## Documentation

`docs/ScanVault-Guide.html` (and the matching `.pdf`) explains the whole project for a
beginner: the folder map, how React calls PHP, every endpoint, the database tables,
setup, everyday tasks, troubleshooting and a glossary. To regenerate the PDF from
`frontend/`, run `node scripts/generate-docs.mjs` when Chrome and `puppeteer-core`
are available.

## Admin dashboard

| Page | What it controls |
|------|------------------|
| Dashboard | Image/contact counts, unread contacts, recent uploads, quick actions |
| Gallery | Upload a file or add an image by URL, edit title/alt text, sort order, show/hide, delete |
| Contact | Read contact submissions in a table, open a message, mark read/unread, reply by email, delete |
| Site settings | Site name, tagline, intro, contact email/phone/address (used by the React site) |
| Account | Display name and password change |

Every page needs a session login. Forms are CSRF-protected, passwords are stored with
`password_hash`, and sign-in attempts are throttled. Only images marked **visible** reach the site.
The React admin uses `/api/v1/admin?action=...`; Vite proxies this to
`/scanvault/backend/admin-api.php`. `/scanvault/admin/api.php` remains a compatibility alias,
and old PHP page URLs redirect to the corresponding `/admin/*` React route.

## API

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/v1/gallery` | GET | Visible gallery images (`{ images: [...] }`) |
| `/api/v1/site` | GET | Public settings (`{ settings: {...} }`) |
| `/api/v1/contact` | POST | Contact form (`name`, `email`, `phone`, `subject`, `message`) |
| `/api/v1/admin?action=session` | GET | Current login and CSRF token |
| `/api/v1/admin?action=login` | POST | Start an admin session |
| `/api/v1/admin?action=dashboard` | GET | Dashboard counts and recent activity (authenticated) |
| `/api/v1/admin?action=images` | GET | Gallery management data (authenticated) |
| `/api/v1/admin?action=messages` | GET | Contact inbox (authenticated) |

All endpoints answer with JSON. The public client is `frontend/src/services/api.js`; the
authenticated admin client is `frontend/src/admin/adminApi.js`. `contact.php` returns 201 on success,
422 with an `errors` map on
invalid input, 429 when throttled and 500 when the database is down.

A successful contact response also includes a `submission` receipt (reference number, name,
email, subject and timestamp) and the delivery status of both emails (`admin` and `user`).
The React page shows that receipt in a five-second animated confirmation.

## Email

All email code lives in `backend/mail/`:

- `Mailer.php` — dependency-free SMTP client with TLS/SSL and AUTH LOGIN, plus `mail()` and
  local `.eml` capture transports,
- `contact-mailer.php` — sends the admin notification and the visitor thank-you email,
- `templates/` — branded HTML templates with plain-text fallbacks,
- `config.php` — transport, sender, admin address and SMTP settings,
- `outbox/` and `logs/` — local captures and delivery logs.

Every accepted contact submission sends **two** messages: a detailed notification to the
site administrator and a thank-you confirmation to the visitor. Both include the reference
number and submitted details. Email delivery never blocks the form: if sending fails, the
message is already safely stored in MySQL and the failure is logged.

Configure SMTP with `SCANVAULT_SMTP_HOST`, `SCANVAULT_SMTP_PORT`, `SCANVAULT_SMTP_USER`,
`SCANVAULT_SMTP_PASSWORD`, `SCANVAULT_MAIL_FROM` and `SCANVAULT_ADMIN_EMAIL`. Until an SMTP
host is configured, messages are written to `backend/mail/outbox/` as `.eml` files, so the
flow can be tested locally without sending real mail. See `backend/mail/README.md` for the
full variable list and examples.

The contact integration test inserts a database message and is guarded by
`SCANVAULT_TEST_ALLOW_WRITES=1`; it forces file-based mail delivery. The SMTP test sends a real
email and should only be run intentionally.

## How the site behaves without Apache/MySQL

The React site keeps rendering when the backend is unavailable:

- header/contact details fall back to built-in values when `site.php` cannot be reached,
- the gallery shows a clear **Gallery images not found** panel with **Try again** instead of an error,
- a photo whose link is broken shows an **Image not found** card in its place,
- the contact form explains that sending is unavailable instead of failing silently.

The React admin needs Apache + MySQL for its PHP API. If the API is unavailable, the admin shows
the server error instead of using mock data.

## Configuration

`backend/config.php` reads these environment variables (XAMPP defaults in brackets):

- `SCANVAULT_DB_HOST` [`127.0.0.1`]
- `SCANVAULT_DB_NAME` [`scanvault`]
- `SCANVAULT_DB_USER` [`root`]
- `SCANVAULT_DB_PASSWORD` [empty]
- `SCANVAULT_ALLOWED_ORIGINS` [exact, comma-separated frontend origins]
- `SCANVAULT_SESSION_SAMESITE` [`Lax`; use `None` for a cross-site API]
- `SCANVAULT_SESSION_SECURE` [`false` locally; `true` for HTTPS]
- `SCANVAULT_BACKEND_URL` [absolute backend URL for uploaded media when hosted separately]

Keep `backend/uploads` writable by Apache (created on first upload) and set
`upload_max_filesize` to at least `5M` and `post_max_size` above `5M` in `php.ini`. Uploads accept
JPEG/PNG/GIF/WebP and MP4/WebM up to 5 MB and are stored under generated names; `backend/uploads/.htaccess`
blocks script execution.

The installer reads `backend/schema.sql`, so the table definitions live in one file. Running
setup again is how an older database gets missing columns added — for example `images.url`,
which the gallery needs.

For a public server: use a dedicated database user and password, serve over HTTPS, change the
default admin password, and do not expose `admin/` more widely than needed.

## How the site is served

- **React site + admin:** Vite dev server at <http://localhost:5173/> and
  <http://localhost:5173/admin> (`npm run dev` in `frontend/`).
- **PHP API + installer:** Apache at <http://localhost/scanvault/backend/> and
  <http://localhost/scanvault/admin/install.php>.

`npm run build` produces one static React app; `/admin/*` uses the same SPA entry point.
For separate Netlify/Vercel and PHP hosting, set `VITE_API_BASE_URL` to the PHP host's
`/api/v1` URL and `VITE_ADMIN_API_BASE_URL` to its `/api/v1/admin` URL. Configure PHP rewrites
for `/api/v1/*`, set `SCANVAULT_BACKEND_URL` for uploaded media, and set
`SCANVAULT_ALLOWED_ORIGINS` to the exact frontend origin(s). For cross-site admin sessions,
serve both over HTTPS and set `SCANVAULT_SESSION_SAMESITE=None` and
`SCANVAULT_SESSION_SECURE=true`. Do not use wildcard CORS.
