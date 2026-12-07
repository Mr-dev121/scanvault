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
[![Live product](https://img.shields.io/badge/Live_product-techstrota.cloud-7c5cfc?style=for-the-badge)](https://techstrota.cloud)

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
