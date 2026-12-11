<<<<<<< HEAD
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
=======
<div align="center">
  <img src=".github/assets/banner.svg" alt="ScanVault — scan, organise and archive documents anywhere" width="100%">
</div>

<div align="center">

### Smart document scanning & management, end to end

A Flutter capture app that pushes scanned media into a role-based **Laravel Filament** portal.
This repository is the **React showcase website**, its documentation and its presentation.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0b1020)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![Node](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)

[![Screenshots](https://img.shields.io/badge/Screenshots-real_captures_only-f5b02e?style=for-the-badge)](#-screenshots)
</div>

<img src=".github/assets/divider.svg" alt="" width="100%">

> **Showcase only.** This repository holds the marketing website, docs and slides. It is **not** the Laravel portal, it does not scan documents and it stores no user data. Every image in `public/assets/images` is a real capture — no mockups, no concept art.

## ✨ What is in this project

| Area | Description |
| --- | --- |
| **Showcase website** | 12 routes + a custom 404, fully responsive, dark ScanVault theme on Bootstrap 5 |
| **Live portal demo** | Role switcher, capacity slider, usage donut and a searchable manager table |
| **Navigation** | Hover mega-menus, an accordion mobile drawer, and a `Ctrl`/`Cmd` + `K` command palette |
| **Interactive demos** | Feature filtering, document explorer, capacity guardrail simulator, gallery lightbox, accordion FAQ, validated contact form |
| **Real assets** | 13 screenshots from the Flutter app and the Filament portal, plus the brand mark |
| **Documentation** | Master documentation, beginner manual, system workflow, architecture, stack and reference notes |
| **Presentation** | Deck, speaker notes and a printable slide PDF |

The visual identity is shared with the production portal: near-black surfaces, dark navy sidebars, rounded bordered cards and an amber accent. The mobile app's purple is kept as a secondary accent.

## 📸 Screenshots

<div align="center">

<table>
  <tr>
    <td align="center"><img src="public/assets/images/mobile-app/mobile-folder-list.jpeg" width="160" alt="ScanVault mobile folder navigator"></td>
    <td align="center"><img src="public/assets/images/mobile-app/mobile-batch-selection.jpeg" width="160" alt="Batch photo selection inside a folder"></td>
    <td align="center"><img src="public/assets/images/mobile-app/mobile-upload-confirmation.jpeg" width="160" alt="Upload confirmation dialog"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Folder navigator</b><br>Nested folders with media counts</sub></td>
    <td align="center"><sub><b>Batch selection</b><br>Multiple images queued as one upload</sub></td>
    <td align="center"><sub><b>Upload confirmation</b><br>Explicit confirm before sending</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><img src="public/assets/images/admin-module/admin-dashboard-usage.jpeg" width="400" alt="Admin dashboard with used versus remaining capacity chart"></td>
    <td align="center"><img src="public/assets/images/admin-module/admin-create-user-form.jpeg" width="400" alt="Create user form with role and max limit fields"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Admin dashboard</b><br>Usage guardrail and manager limits</sub></td>
    <td align="center"><sub><b>Create user</b><br>Role, password rules and max limit</sub></td>
  </tr>
</table>

</div>

The built-in gallery at `/gallery` browses 11 of these captures, grouped by mobile app and admin portal, with a keyboard-friendly lightbox.

<img src=".github/assets/divider.svg" alt="" width="100%">

## 🚀 Quick start

```bash
npm install
npm run dev      # http://localhost:5173/
```

```bash
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

> Requires **Node.js 20 or newer** (built and tested on Node 26).

## 🧰 Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| UI | React 19 + JSX | Component-per-page structure with local state only |
| Build | Vite 7 | Instant dev server, tiny production config |
| Routing | React Router 7 | 12 static routes plus a catch-all 404 |
| Styling | Bootstrap 5 + custom CSS | Grid and utilities from Bootstrap, identity from `src/styles` |
| Icons | Bootstrap Icons | Vector icon set bundled with the app, no external icon service |
| Screenshots & PDFs | `puppeteer-core` + local Chrome | Deterministic document and image generation |
| Slides | `pptxgenjs` | Deck generated from the same content as the docs |
| Hosting | Netlify | Static SPA with a catch-all redirect |

## 🗺️ Routes

| Route | Page |
| --- | --- |
| `/` | Home — product story, stats, features, modules and live portal demo |
| `/features` | Features overview |
| `/modules` | Modules overview |
| `/about` | About ScanVault |
| `/features/mobile-app` | Mobile app features |
| `/features/admin-dashboard` | Admin dashboard features |
| `/modules/user` | User module |
| `/modules/manager` | Manager module |
| `/modules/admin` | Admin module |
| `/gallery` | Interface gallery |
| `/faq` | FAQ |
| `/contact` | Contact |
| `*` | Custom 404 |

## 📁 Project structure

```text
scan-vault/
├── index.html
├── vite.config.js
├── netlify.toml
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── images/{branding,mobile-app,admin-module}
│       ├── reference/
│       └── videos/
├── src/
│   ├── main.jsx / App.jsx
│   ├── components/     shared UI — Header, Footer, Button, CTA, Reveal, PortalDemo …
│   ├── pages/          one page per route
│   ├── data/           features, modules, gallery, FAQ
│   ├── styles/         global, components, portal, animations, responsive
│   └── utils/helpers.js
├── docs/               master docs, manual, workflow, presentation
├── scripts/            docs, presentation, team sync and smoke test
└── .github/assets/     animated banner and divider used by this README
```

## 🛠️ Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production bundle into `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run smoke-test` | Headless check of routes, console errors, images and overflow |
| `npm run docs:build` | Regenerate every PDF from the HTML sources |
| `npm run presentation:build` | Regenerate the PPTX, slide PDF and speaker-note check |

PDF generation drives the locally installed Google Chrome through `puppeteer-core`. Set `CHROME_PATH` when Chrome lives somewhere else.

```bash
# smoke test against a running preview
SMOKE_BASE_URL=http://localhost:4173 npm run smoke-test
```

## 📚 Documentation map

| File | Purpose |
| --- | --- |
| `docs/Scan-Vault-Master-Documentation.html` / `.pdf` | Full project documentation — 28 sections plus appendix |
| `docs/beginner-html-manual.html` / `docs/Scan-Vault-HTML-Manual.pdf` | Beginner manual for every technology used |
| `docs/Scan-Vault-System-Workflow.html` / `.pdf` | Nine workflow and architecture diagrams |
| `docs/Dynamic-Website.html` / `docs/Scan-Vault-Dynamic-Website.pdf` | Every dynamic behaviour, plus the honest static/data boundary |
| `docs/project-overview.md` | Short project summary |
| `docs/architecture.md` | Technical architecture and decisions |
| `docs/workflow.md` | Written workflow reference |
| `docs/technology-stack.md` | Stack, versions and reasons |
| `docs/folder-structure.md` | Annotated folder guide |
| `docs/reference-sources.md` | Organised source links |
| `docs/presentation/Scan-Vault-Presentation.pptx` | Presentation deck |
| `docs/presentation/presentation-notes.md` | Speaker notes, slide by slide |

## ☁️ Deploy to Netlify

1. Push the repository to GitHub.
2. In Netlify choose **Add new site → Import an existing project**.
3. Build command `npm run build`, publish directory `dist`.
4. Deploy, then open each route directly to confirm the SPA fallback.

`netlify.toml` already carries the redirect and security headers:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

The Laravel portal itself cannot run on Netlify — it needs PHP hosting, MySQL and writable storage.

<img src=".github/assets/divider.svg" alt="" width="100%">

## 🧪 What is demonstration-only

- The contact form has **no backend**: it validates input and keeps up to five messages in `localStorage` under `scan-vault-demo-messages`. Nothing is emailed.
- The home portal demo, feature filters, command palette and capacity simulator run on React state alone.
- The command palette searches a fixed client-side list of 24 destinations — it is not a server search.
- Gallery cards and the document explorer use sample data.
- There is no website authentication, live scanning, OCR or cloud upload in this repository.
- Interactive previews such as the portal demo are illustrative HTML/CSS and labelled as such; every file under `public/assets/images` is a real capture.
- Metrics like "380K+ images" come from the product brief, not from this site's traffic.

## ♿ Accessibility & quality

- Semantic landmarks, one `h1` per page, labelled form fields and visible focus rings.
- Descriptive alt text on screenshots; decorative icons hidden from assistive technology.
- Lightbox, command palette and mobile menu all close on `Esc`; the lightbox supports arrow keys and both trap scrolling.
- `prefers-reduced-motion` disables reveals, floating mockups and counter animation.
- Checked for horizontal overflow at 390, 820 and 1440 px.
- `npm run smoke-test` fails on console errors, missing images or horizontal overflow.

## 📄 License & attribution

ScanVault is developed by [Techstrota](https://techstrota.com). Third-party product names and links belong to their respective owners. No stock photography is used.

<div align="center">
  <img src=".github/assets/divider.svg" alt="" width="100%">
  <sub>Built with React, Vite and an unreasonable amount of care for dark mode.</sub>
</div>
>>>>>>> 201d1b950d9cfb297e482fe41e2a315a1cba0f7b
