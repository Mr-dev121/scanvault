<div align="center">
  <img src=".github/assets/banner.svg" alt="ScanVault — scan, organise and archive documents anywhere" width="100%">
</div>

<div align="center">

### Smart document scanning & management, end to end

The public website and admin dashboard are built in React. PHP provides their JSON API,
and MySQL stores gallery, contact and site-setting data. The site also showcases the
ScanVault mobile capture app.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0b1020)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![Node](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)

[![Netlify](https://img.shields.io/badge/Netlify-ready-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com)
[![Screenshots](https://img.shields.io/badge/Screenshots-real_captures_only-f5b02e?style=for-the-badge)](#-screenshots)
[![Live product](https://img.shields.io/badge/Live_product-techstrota.cloud-7c5cfc?style=for-the-badge)](https://techstrota.cloud)

</div>

<img src=".github/assets/divider.svg" alt="" width="100%">

> **Architecture:** React is the frontend for both the public site and the admin dashboard. PHP is the API/backend and MySQL is the database. The mobile app is a separate product; its screenshots and product information are showcased here.

## ✨ What is in this project

| Area | Description |
| --- | --- |
| **React website** | Public product pages and a custom 404, fully responsive, dark ScanVault theme on Bootstrap 5 |
| **React admin** | Login, setup, dashboard, gallery, contact inbox and account management |
| **Live portal demo** | Role switcher, capacity slider, usage donut and a searchable manager table |
| **Navigation** | Hover mega-menus, an accordion mobile drawer, and a `Ctrl`/`Cmd` + `K` command palette |
| **Interactive demos** | Feature filtering, document explorer, capacity guardrail simulator, gallery lightbox, accordion FAQ, validated contact form |
| **Real assets** | 13 screenshots from the Flutter app and the Filament portal, plus the brand mark |
| **Documentation** | Complete beginner guide (HTML + PDF) covering the React/PHP/MySQL connection, setup, tasks and troubleshooting |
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

The `/gallery` page shows only photos added in the admin panel (file upload or image URL), with a keyboard-friendly lightbox.

<img src=".github/assets/divider.svg" alt="" width="100%">

## 🚀 Quick start

```bash
npm install
npm run dev      # http://localhost:5173/
```

For the API-backed site and admin, start Apache and MySQL, then open
`http://localhost:5173/admin/setup` and click **Run setup**. Vite proxies
`/api/v1/*` to the PHP endpoints in `backend/`. Sign in at
`http://localhost:5173/admin`; the React admin manages uploads, gallery visibility,
contact messages and the admin account. Changes persist in MySQL.

The public website and admin use the same React app. Keep `npm run dev` running
and open <http://localhost:5173/> or <http://localhost:5173/admin>. PHP and MySQL
remain on Apache; the old PHP admin URLs redirect to the React routes.

```bash
npm run build     # optional static build → dist/
npm run preview   # serve that build locally
```

> Requires **Node.js 20 or newer** (built and tested on Node 26).

## 🧰 Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| UI | React 19 + JSX | Component-per-page structure with local state only |
| Build | Vite 7 | Instant dev server, tiny production config |
| Routing | React Router 7 | Public routes plus the `/admin/*` workspace |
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
| `/admin` | Admin dashboard (login required) |
| `/admin/setup` | Database setup |
| `/admin/gallery` | Gallery management |
| `/admin/messages` | Contact inbox |
| `/admin/account` | Admin account |
| `*` | Custom 404 |

## 📁 Project structure

```text
scanvault2/            # this folder = all React/site code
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
│   ├── services/api.js public API client
│   ├── admin/          authenticated React admin, auth context, pages and API client
│   ├── components/     shared UI — Header, Footer, Button, CTA, Reveal, PortalDemo …
│   ├── pages/          one page per route
│   ├── data/           features, modules, FAQ
│   ├── styles/         global, components, portal, animations, responsive
│   └── utils/helpers.js
├── scripts/            docs PDF, presentation, team sync, smoke test
├── dist/               production build (npm run build)
└── .github/assets/     animated banner and divider used by this README

The PHP side lives outside this folder, in the project root:
`backend/` (JSON API + uploads + schema) and `admin/` (installer, session helpers and old-URL redirects).
```

## 🛠️ Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Production bundle into `dist/` |
| `npm run preview` | Serve `dist/` locally |
The repository includes `scripts/smoke-test.mjs`, `scripts/generate-docs.mjs` and
`scripts/generate-presentation.mjs`. They can be run with Node when their optional
browser/generation dependencies are available. PDF generation uses local Chrome through
`puppeteer-core`; set `CHROME_PATH` if Chrome lives elsewhere.

```bash
# smoke test against a running preview
SMOKE_BASE_URL=http://localhost:4173 node scripts/smoke-test.mjs
```

## 📚 Documentation map

| File | Purpose |
| --- | --- |
| `../docs/ScanVault-Guide.html` | Complete beginner guide — folder map, how React calls PHP, API routes, database, setup, tasks, troubleshooting, glossary |
| `../docs/ScanVault-Guide.pdf` | The same guide as a printable PDF (23 pages) |
| `../README.md` | Short overview of the three folders and the quick start |
| `README.md` | This file — the React public site and admin frontend |

## ☁️ Deploy to Netlify

1. Push the repository to GitHub.
2. In Netlify choose **Add new site → Import an existing project**.
3. Build command `npm run build`, publish directory `dist`.
4. Configure API and CORS variables below, deploy, then check direct routes.

Use the repository root as the base directory; `netlify.toml` carries the redirect
and security headers. If importing the parent workspace instead, set the base directory
to `frontend`.

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

The PHP API and MySQL remain on a PHP host. Configure `VITE_API_BASE_URL` as that
host's `/api/v1` URL and `VITE_ADMIN_API_BASE_URL` as `/api/v1/admin`. Add the exact
Netlify origin to `SCANVAULT_ALLOWED_ORIGINS`; cross-site admin sessions require HTTPS,
`SCANVAULT_SESSION_SAMESITE=None` and `SCANVAULT_SESSION_SECURE=true`.

<img src=".github/assets/divider.svg" alt="" width="100%">

## 🧪 What is demonstration-only

- The home portal demo, feature filters, command palette and capacity simulator run on React state alone.
- The command palette searches a fixed client-side list of 24 destinations — it is not a server search.
- The `/gallery` page is driven entirely by the PHP/MySQL API, so it shows nothing until photos are added in the admin panel.
- There is no website authentication, live scanning, OCR or cloud storage in this repository.
- Interactive previews such as the portal demo are illustrative HTML/CSS and labelled as such; every file under `public/assets/images` is a real capture.
- Metrics like "380K+ images" come from the product brief, not from this site's traffic.

## ♿ Accessibility & quality

- Semantic landmarks, one `h1` per page, labelled form fields and visible focus rings.
- Descriptive alt text on screenshots; decorative icons hidden from assistive technology.
- Lightbox, command palette and mobile menu all close on `Esc`; the lightbox supports arrow keys and both trap scrolling.
- `prefers-reduced-motion` disables reveals, floating mockups and counter animation.
- Checked for horizontal overflow at 390, 820 and 1440 px.
- `node scripts/smoke-test.mjs` fails on console errors, missing images or horizontal overflow.

## 📄 License & attribution

ScanVault is developed by [Techstrota](https://techstrota.com). Third-party product names and links belong to their respective owners. No stock photography is used.

<div align="center">
  <img src=".github/assets/divider.svg" alt="" width="100%">
  <sub>Built with React, Vite and an unreasonable amount of care for dark mode.</sub>
</div>
