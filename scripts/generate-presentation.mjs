import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";
import PptxGenJS from "pptxgenjs";

const root = process.cwd();
const outDir = path.join(root, "docs", "presentation");

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const executablePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));

if (!executablePath) {
  console.error("Chrome was not found. Set CHROME_PATH.");
  process.exit(1);
}

const NAVY = "07080C";
const NAVY_SOFT = "141822";
const AMBER = "F5B02E";
const WHITE = "FFFFFF";
const BODY = "C3C9D4";
const MUTED = "8A93A5";

const assets = {
  mobileFolders: "public/assets/images/mobile-app/mobile-folder-list.jpeg",
  mobileSelection: "public/assets/images/mobile-app/mobile-batch-selection.jpeg",
  mobileUpload: "public/assets/images/mobile-app/mobile-upload-confirmation.jpeg",
  adminDash: "public/assets/images/admin-module/admin-dashboard-usage.jpeg",
  managerList: "public/assets/images/admin-module/admin-manager-list.jpeg",
  limit: "public/assets/images/admin-module/admin-creation-limit-reached.jpeg",
};

const slides = [
  {
    kind: "cover",
    kicker: "Product showcase · 2026",
    title: "ScanVault",
    subtitle: "Smart Document Scanning & Management",
    text: "A Flutter mobile capture app and role-based Laravel Filament workspaces for structured, secure document management.",
    meta: ["ScanVault by Techstrota", "React showcase · Laravel + Flutter product"],
    notes:
      "Good morning. This is ScanVault: a document scanning and management ecosystem. The product has a Flutter mobile app for field capture and a Laravel Filament portal for managers and company admins. Today we will show the problem, the system, our three role modules, the website we built to present it, and an honest look at what is and is not implemented.",
  },
  {
    kind: "table",
    kicker: "Showcase structure",
    title: "Pages, shared components and one theme",
    rows: [
      ["Area", "Location", "Contents"],
      ["Pages + content", "src/pages/", "One page per route, each with its own copy and sample data"],
      ["Components", "src/components/", "Header, footer, buttons, page framing and motion"],
      ["Theme", "src/styles/", "One dark ScanVault identity defined by shared tokens"],
    ],
    notes:
      "The website is organised into pages and shared components. Every route has one page file that owns its copy, cards and sample data, so a beginner can change one page without hunting through other folders. Only reusable pieces live in the components folder. The near-black and amber ScanVault identity is defined once in the shared styles.",
  },
  {
    kind: "content",
    kicker: "Project introduction",
    title: "Paper capture with no structure is a data loss problem",
    bullets: [
      "Organisations still photograph invoices, forms and site reports.",
      "Files stay on personal phones and disappear with the device.",
      "A folder hierarchy never forms, so nobody can find a document later.",
      "No role boundary: a shared link exposes an entire folder.",
      "No capacity record: accounts and storage grow unmanaged.",
    ],
    image: assets.mobileFolders,
    caption: "Real mobile screenshot · nested folders",
    notes:
      "ScanVault started from a simple observation. Field teams already scan documents with their phones, but the image lands in a personal gallery. There is no folder, no owner, no audit trail and no limit. When someone leaves, the documents leave with them. So the product does not try to teach a new behaviour; it gives the existing behaviour a structure.",
  },
  {
    kind: "content",
    kicker: "Problem statement",
    title: "Three failures that a shared drive cannot fix",
    bullets: [
      "Structure: camera filenames like IMG_2041 tell nobody which project a file belongs to.",
      "Permission: forwarding a folder link shares every file inside it, permanently.",
      "Accountability: no record of who uploaded what, or which limit was reached.",
      "Reporting: no reliable count of users, photos or storage per team.",
    ],
    notes:
      "A normal cloud drive solves storage, not governance. It does not know that a field user should only capture, a manager should review one team, and an admin should govern a company. Those three failures — structure, permission and accountability — shaped every design decision in the product.",
  },
  {
    kind: "content",
    kicker: "Proposed solution",
    title: "A vault with a hierarchy, roles and hard limits",
    bullets: [
      "Capture requires a destination folder, so structure exists before upload.",
      "Company → manager → user scoping is enforced in queries, not only in the UI.",
      "Admin assigns a user quota; the portal blocks creation at zero.",
      "Dashboards report users, documents, storage and recent activity.",
      "Mobile app for capture; Filament portal for oversight.",
    ],
    image: assets.adminDash,
    caption: "Real portal screenshot · usage dashboard",
    notes:
      "The solution is four rules. Capture in context, so a folder is chosen first. Scope every query by role and company. Make capacity explicit and block actions when it runs out. And measure the workspace so managers and admins can report on it. The screenshot is the real Filament dashboard, not a mockup.",
  },
  {
    kind: "twoColumn",
    kicker: "Project objectives",
    title: "What the project set out to achieve",
    columns: [
      [
        "Make your documents digital — capture paper with a phone and keep it in one place.",
        "Organise everything in folders — every scan lands in a company, manager and user folder.",
      ],
      [
        "Keep each company private — role-based access and tenant isolation protect every file.",
      ],
    ],
    notes:
      "Three clear messages guided the work: capture, organise and protect. On the About page each one is shown as a numbered card (01, 02, 03) with a short headline so a visitor reads the message at a glance: make your documents digital, organise everything in folders, keep each company private.",
  },
  {
    kind: "twoColumn",
    kicker: "Main application features",
    title: "Capabilities across the app and the portal",
    columns: [
      [
        "Camera scanning and batch upload into folders.",
        "Nested folder navigation with per-folder counts.",
        "Search, preview, download and share within scope.",
      ],
      [
        "Role-based dashboards for manager and admin.",
        "Capacity guardrails and tenant assignment.",
        "Activity, usage and storage reporting.",
      ],
    ],
    notes:
      "The feature set is deliberately smaller than a general document management platform. There is no OCR and no workflow builder. What exists is the narrow path from capture to review to governance, done with clear permissions. That focus is what makes the three-tier model explainable.",
  },
  {
    kind: "content",
    kicker: "Mobile application",
    title: "A capture flow short enough to use on site",
    bullets: [
      "Token login; accounts are issued by a manager.",
      "Home tab: folders, upload, camera and subfolder creation.",
      "Nested folder navigator with image, video and PDF counts.",
      "Preview, then confirm before syncing to the vault.",
      "Batch-select photos, then confirm one upload.",
    ],
    image: assets.mobileSelection,
    caption: "Real mobile screenshot · batch selection",
    notes:
      "The app is Flutter and ships on Android. The design assumes one hand and a stack of paper: every primary action is reachable from the bottom tabs. Multiple photos can be selected inside a folder and uploaded as one confirmed batch. Notice that no administrative control appears on the phone at all.",
  },
  {
    kind: "content",
    kicker: "User module · Tier 03",
    title: "Personal scope, personal documents",
    bullets: [
      "Mobile-only access; no portal and no other users' folders.",
      "Browse assigned folders and create subfolders.",
      "Capture documents or upload existing media.",
      "Search, preview and manage their own files.",
      "Account issued by a manager — no public sign-up.",
    ],
    image: assets.mobileFolders,
    caption: "Real mobile screenshot · folder list",
    notes:
      "The user module is the simplest scope: a person and their folders. It is intentionally limited. The mobile-only rule means there is no browser attack surface for this role, and the account cannot exist without a manager creating it. On the website, the user module page includes a working sample document filter that the evaluators can try.",
  },
  {
    kind: "content",
    kicker: "Manager module · Tier 02",
    title: "Run a team without seeing another team",
    bullets: [
      "Creates field users up to an admin-assigned limit.",
      "Reviews and downloads documents from their own group.",
      "Sees photos, users and storage for the sub-tenant.",
      "Cannot open another manager's panel or raise its own quota.",
      "Reports roll upward to the admin dashboard.",
    ],
    image: assets.managerList,
    caption: "Real portal screenshot · manager list",
    notes:
      "The manager is the middle layer, and the quota is the important detail. The manager can create users, but only while the admin's allowance remains. In the website demonstration the create button is deliberately disabled at full capacity. The image is a real portal capture of the manager list where those limits are assigned.",
  },
  {
    kind: "content",
    kicker: "Admin module · Tier 01",
    title: "Company governance inside a hard boundary",
    bullets: [
      "Creates managers, assigns limits and assigns users to the company.",
      "Browses every folder, photo and document in that company.",
      "Monitors usage, storage and recent activity.",
      "Controls backups, deletions and workspace settings.",
      "Cannot cross into another company's data.",
    ],
    image: assets.limit,
    caption: "Real portal screenshot · creation limit reached",
    notes:
      "The admin is the top of the chain but not a super admin. The company boundary is absolute. This screenshot is the real guardrail: the available limit reached zero, so the portal blocked account creation and told the admin to contact the super admin. That behaviour is the clearest proof that capacity is enforced on the server, not just drawn on a dashboard.",
  },
  {
    kind: "diagram",
    kicker: "System architecture",
    title: "Two clients, one domain, one isolated data layer",
    boxes: [
      { x: 0.6, y: 1.75, w: 2.65, h: 0.95, label: "Flutter mobile app", sub: "capture + upload" },
      { x: 3.67, y: 1.75, w: 2.65, h: 0.95, label: "Admin / manager portal", sub: "Filament dashboards" },
      { x: 6.74, y: 1.75, w: 2.65, h: 0.95, label: "React showcase", sub: "static presentation" },
      { x: 0.6, y: 3.25, w: 5.72, h: 0.95, label: "Laravel API + policies", sub: "Sanctum tokens · role checks · tenant scope" },
      { x: 6.74, y: 3.25, w: 2.65, h: 0.95, label: "MySQL + storage", sub: "records + media" },
    ],
    note: "The React showcase has no access to the database or the API. Netlify serves static files only.",
    notes:
      "This is the architecture in one picture. The Flutter app and the two portal roles reach the same Laravel domain logic. Sanctum protects the app requests; the session guard protects the portal. Policies and tenant scoping sit below both. MySQL and file storage hold the data. The React showcase website is deliberately outside the chain: it is static and has no credentials.",
  },
  {
    kind: "twoColumn",
    kicker: "Technology stack",
    title: "Chosen for reliability, not novelty",
    columns: [
      [
        "Flutter — one codebase, Android build.",
        "Laravel — API, validation, policies, storage.",
        "Filament — admin resources, tables and forms.",
      ],
      [
        "MySQL — relational tenants, folders, documents.",
        "Sanctum — token authentication for the app.",
        "React + Vite + Bootstrap — the showcase website.",
      ],
    ],
    note: "No TypeScript, no state library and no backend in the showcase repository.",
    notes:
      "For the product we chose Flutter for the client and Laravel with Filament for the portal. The data is relational by nature, so MySQL was the obvious fit. For the website we chose React with Vite because it is fast, static and deployable for free on Netlify. We avoided TypeScript and a state library so that a beginner on the team can read every file.",
  },
  {
    kind: "table",
    kicker: "Showcase highlights",
    title: "What the website demonstrates",
    rows: [
      ["Screen", "What it shows", "Interaction"],
      ["Home portal demo", "Role switching and capacity", "Live usage meters and searchable table"],
      ["Module pages", "Role responsibilities", "Document filter and guardrail"],
      ["Gallery / FAQ / Contact", "Evidence and answers", "Lightbox, accordion, validation"],
    ],
    notes:
      "The website is a real multi-page React application. The home page includes a working portal demo that switches between admin, manager and user, and recalculates capacity live. The module pages connect each capability to its role, while the gallery, FAQ and contact page cover evidence, answers and a clearly labelled demo form.",
  },
  {
    kind: "content",
    kicker: "Website demonstration",
    title: "Twelve routes that explain the whole ecosystem",
    bullets: [
      "/ — product story, stats, features, modules and live portal demo.",
      "/features and /modules — capability matrix and role comparison.",
      "/features/mobile-app, /modules/user, /manager, /admin — deep dives.",
      "/features/admin-dashboard — interactive capacity guardrail.",
      "/gallery, /faq, /contact, /about — evidence, answers and context.",
    ],
    image: assets.mobileUpload,
    caption: "Real mobile screenshot · upload confirmation",
    notes:
      "The website is the presentation layer, and it is a real multi-page React application. Every route works on direct refresh through the Netlify redirect. The gallery contains only real captures from the app and portal. The contact form validates input and stores a demo message locally, and it tells the visitor plainly that nothing was emailed.",
  },
  {
    kind: "closing",
    kicker: "Conclusion",
    title: "A structured vault, honestly presented",
    bullets: [
      "Delivered: Flutter capture app, Filament role portals, capacity guardrails.",
      "Delivered: responsive React showcase, shared theme, documentation and this deck.",
      "Verified: production build, all routes, no console errors and no overflow.",
      "Next: OCR and content search, an internal app release and a real contact endpoint.",
      "Next: add more real captures as the product grows.",
    ],
    notes:
      "To conclude: ScanVault gives scattered document capture a structure, a role model and an enforceable capacity limit. We delivered the product story as a complete website using real app and portal screenshots, plus the written documentation and this deck. Future work is OCR, an internal app release and a real contact endpoint. Thank you — we are happy to take questions.",
  },
];

/* --------------------------------------------------------------- BROWSER ---- */

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"],
});

/* ---------------------------------------------------------------- PPTX ---- */

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_16x9";
pptx.author = "Techstrota";
pptx.company = "ScanVault";
pptx.subject = "ScanVault product showcase presentation";
pptx.title = "ScanVault — Smart Document Scanning & Management";

const W = 10;
const H = 5.625;

function addChrome(slide, number) {
  slide.background = { color: NAVY };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: 0.055, fill: { color: AMBER } });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 7.9,
    y: -1.35,
    w: 3.7,
    h: 3.7,
    fill: { color: NAVY, transparency: 100 },
    line: { color: "2A3040", width: 1 },
  });
  slide.addText("SCANVAULT", {
    x: 0.55, y: 0.26, w: 3, h: 0.22,
    fontSize: 8.5, bold: true, color: AMBER, charSpacing: 2.4,
  });
  slide.addText(String(number).padStart(2, "0"), {
    x: 8.95, y: 0.26, w: 0.6, h: 0.22,
    fontSize: 8.5, color: MUTED, align: "right",
  });
  slide.addText("ScanVault · Product Showcase", {
    x: 0.55, y: 5.2, w: 5, h: 0.22,
    fontSize: 8, color: MUTED,
  });
  slide.addText(String(number), {
    x: 9.1, y: 5.2, w: 0.45, h: 0.22,
    fontSize: 8, color: MUTED, align: "right",
  });
}

function addHeading(slide, kicker, title) {
  slide.addText(kicker.toUpperCase(), {
    x: 0.55, y: 0.58, w: 8.9, h: 0.24,
    fontSize: 9, bold: true, color: AMBER, charSpacing: 1.8,
  });
  slide.addText(title, {
    x: 0.55, y: 0.86, w: 8.95, h: 0.95,
    fontSize: 26, bold: true, color: WHITE, valign: "top",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.55, y: 1.78, w: 0.85, h: 0.035, fill: { color: AMBER },
  });
}

function addBullets(slide, bullets, x, y, w, h, fontSize = 13) {
  slide.addText(
    bullets.map((text) => ({
      text,
      options: {
        bullet: { indent: 14 },
        color: BODY,
        fontSize,
        breakLine: true,
        paraSpaceAfter: 9,
      },
    })),
    { x, y, w, h, valign: "top" },
  );
}

slides.forEach((data, index) => {
  const slide = pptx.addSlide();
  addChrome(slide, index + 1);
  slide.addNotes(data.notes);

  if (data.kind === "cover") {
    slide.addText(data.kicker.toUpperCase(), {
      x: 0.6, y: 1.55, w: 8.8, h: 0.25,
      fontSize: 10, bold: true, color: AMBER, charSpacing: 2,
    });
    slide.addText(data.title, {
      x: 0.55, y: 1.82, w: 8.9, h: 1.3,
      fontSize: 56, bold: true, color: WHITE,
    });
    slide.addText(data.subtitle, {
      x: 0.6, y: 3.0, w: 8.6, h: 0.4,
      fontSize: 20, color: BODY,
    });
    slide.addText(data.text, {
      x: 0.6, y: 3.5, w: 7.4, h: 0.75,
      fontSize: 11.5, color: MUTED, lineSpacingMultiple: 1.2,
    });
    slide.addShape(pptx.ShapeType.rect, { x: 0.6, y: 4.42, w: 1.1, h: 0.03, fill: { color: AMBER } });
    slide.addText(data.meta.join("   ·   "), {
      x: 0.6, y: 4.58, w: 8.8, h: 0.3,
      fontSize: 9.5, color: MUTED,
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 7.35, y: 2.1, w: 2.0, h: 2.0,
      fill: { color: "1A1508" },
      line: { color: AMBER, width: 1, transparency: 40 },
    });
    slide.addText("SV", {
      x: 7.35, y: 2.1, w: 2.0, h: 2.0,
      fontSize: 34, bold: true, color: AMBER, align: "center", valign: "middle",
    });
    return;
  }

  addHeading(slide, data.kicker, data.title);

  if (data.kind === "content") {
    const hasImage = Boolean(data.image);
    addBullets(slide, data.bullets, 0.6, 2.0, hasImage ? 4.65 : 8.8, 3.0);

    if (hasImage) {
      const imagePath = path.join(root, data.image);
      if (!fs.existsSync(imagePath)) {
        console.error(`Missing presentation image: ${data.image}`);
        process.exitCode = 1;
      } else {
        slide.addImage({
          path: imagePath,
          x: 5.45, y: 1.95, w: 4.0, h: 2.55,
          sizing: { type: "contain", w: 4.0, h: 2.55 },
        });
        slide.addText(data.caption || "", {
          x: 5.45, y: 4.62, w: 4.0, h: 0.25,
          fontSize: 8.5, color: MUTED, italic: true,
        });
      }
    }
    return;
  }

  if (data.kind === "twoColumn") {
    const columnWidth = 4.2;
    [0, 1].forEach((column) => {
      addBullets(
        slide,
        data.columns[column],
        0.6 + column * 4.55,
        2.05,
        columnWidth,
        2.5,
        13,
      );
    });
    if (data.note) {
      slide.addText(data.note, {
        x: 0.6, y: 4.62, w: 8.8, h: 0.3,
        fontSize: 9, color: MUTED, italic: true,
      });
    }
    return;
  }

  if (data.kind === "team") {
    data.cards.forEach((card, cardIndex) => {
      const x = 0.55 + cardIndex * 3.05;
      slide.addShape(pptx.ShapeType.roundRect, {
        x, y: 1.98, w: 2.85, h: 2.95,
        fill: { color: NAVY_SOFT }, line: { color: "2A3040", width: 1 },
        rectRadius: 0.09,
      });
      slide.addShape(pptx.ShapeType.ellipse, {
        x: x + 0.22, y: 2.18, w: 0.5, h: 0.5,
        fill: { color: "1A1508" }, line: { color: AMBER, width: 1, transparency: 40 },
      });
      slide.addText(card.name.charAt(0), {
        x: x + 0.22, y: 2.2, w: 0.5, h: 0.46,
        fontSize: 13, bold: true, color: AMBER, align: "center", valign: "middle",
      });
      slide.addText(card.name, {
        x: x + 0.82, y: 2.18, w: 1.9, h: 0.28,
        fontSize: 15, bold: true, color: WHITE,
      });
      slide.addText(card.role, {
        x: x + 0.82, y: 2.46, w: 1.9, h: 0.24,
        fontSize: 7.5, color: AMBER,
      });
      addBullets(slide, card.items, x + 0.22, 2.92, 2.4, 1.85, 9.5);
    });
    return;
  }

  if (data.kind === "diagram") {
    data.boxes.forEach((box) => {
      const accent = box.y > 3;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: box.x, y: box.y, w: box.w, h: box.h,
        fill: { color: accent ? "221C0B" : NAVY_SOFT },
        line: { color: accent ? "6B5520" : "2A3040", width: 1 },
        rectRadius: 0.07,
      });
      slide.addText(box.label, {
        x: box.x + 0.15, y: box.y + 0.12, w: box.w - 0.3, h: 0.3,
        fontSize: 11, bold: true, color: WHITE,
      });
      slide.addText(box.sub, {
        x: box.x + 0.15, y: box.y + 0.44, w: box.w - 0.3, h: 0.38,
        fontSize: 8, color: MUTED,
      });
    });
    [1.82, 4.89].forEach((x) => {
      slide.addText("\u25BC", {
        x, y: 2.72, w: 0.22, h: 0.22,
        fontSize: 9, color: AMBER, align: "center",
      });
    });
    slide.addText("HTTPS + token", {
      x: 2.1, y: 2.76, w: 1.5, h: 0.2,
      fontSize: 7, color: AMBER,
    });
    slide.addText(data.note, {
      x: 0.6, y: 4.55, w: 8.8, h: 0.4,
      fontSize: 9, color: MUTED, italic: true,
    });
    return;
  }

  if (data.kind === "table") {
    slide.addTable(data.rows, {
      x: 0.6, y: 2.05, w: 8.8,
      colW: [1.7, 3.4, 3.7],
      fontFace: "Segoe UI",
      fontSize: 10.5,
      color: BODY,
      fill: { color: NAVY_SOFT },
      border: { type: "solid", color: "2A3040", pt: 1 },
      align: "left",
      valign: "middle",
      rowH: 0.42,
      margin: 0.08,
    });
    return;
  }

  if (data.kind === "closing") {
    addBullets(slide, data.bullets, 0.6, 2.0, 8.6, 2.6, 12.5);
    slide.addText("Thank you", {
      x: 0.6, y: 4.5, w: 8.8, h: 0.4,
      fontSize: 20, bold: true, color: AMBER,
    });
  }
});

const pptxPath = path.join(outDir, "Scan-Vault-Presentation.pptx");
await pptx.writeFile({ fileName: pptxPath });
console.log(`Generated ${path.relative(root, pptxPath)} (${Math.round(fs.statSync(pptxPath).size / 1024)} KB)`);

/* --------------------------------------------------------- SLIDE HTML ---- */

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderSlideHtml(data, index) {
  const chrome = `
    <div class="kicker"><span>SCANVAULT</span><span>${String(index + 1).padStart(2, "0")}</span></div>`;

  if (data.kind === "cover") {
    return `<section class="slide slide--cover">
      <div class="glow"></div>
      ${chrome}
      <p class="eyebrow">${escapeHtml(data.kicker)}</p>
      <h1>${escapeHtml(data.title)}</h1>
      <p class="subtitle">${escapeHtml(data.subtitle)}</p>
      <p class="cover-text">${escapeHtml(data.text)}</p>
      <div class="cover-meta">${data.meta.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
      <div class="mark">SV</div>
    </section>`;
  }

  if (data.kind === "team") {
    return `<section class="slide">
      ${chrome}
      <p class="eyebrow">${escapeHtml(data.kicker)}</p>
      <h2>${escapeHtml(data.title)}</h2>
      <div class="rule"></div>
      <div class="cards">
        ${data.cards
          .map(
            (card) => `<article class="card">
              <div class="avatar">${card.name.charAt(0)}</div>
              <h3>${escapeHtml(card.name)}</h3>
              <p class="role">${escapeHtml(card.role)}</p>
              <ul>${card.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </article>`,
          )
          .join("")}
      </div>
    </section>`;
  }

  if (data.kind === "twoColumn") {
    return `<section class="slide">
      ${chrome}
      <p class="eyebrow">${escapeHtml(data.kicker)}</p>
      <h2>${escapeHtml(data.title)}</h2>
      <div class="rule"></div>
      <div class="two-col">
        ${data.columns
          .map((column) => `<ul>${column.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`)
          .join("")}
      </div>
      ${data.note ? `<p class="note">${escapeHtml(data.note)}</p>` : ""}
    </section>`;
  }

  if (data.kind === "table") {
    return `<section class="slide">
      ${chrome}
      <p class="eyebrow">${escapeHtml(data.kicker)}</p>
      <h2>${escapeHtml(data.title)}</h2>
      <div class="rule"></div>
      <table>${data.rows
        .map(
          (row, rowIndex) =>
            `<tr>${row
              .map((cell) => (rowIndex === 0 ? `<th>${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`))
              .join("")}</tr>`,
        )
        .join("")}</table>
    </section>`;
  }

  if (data.kind === "diagram") {
    return `<section class="slide">
      ${chrome}
      <p class="eyebrow">${escapeHtml(data.kicker)}</p>
      <h2>${escapeHtml(data.title)}</h2>
      <div class="rule"></div>
      <div class="arch">
        ${data.boxes
          .map(
            (box) => `<div class="arch-box ${box.y > 3 ? "arch-box--accent" : ""}" style="left:${box.x}in;top:${box.y - 1.1}in;width:${box.w}in;">
              <b>${escapeHtml(box.label)}</b><span>${escapeHtml(box.sub)}</span>
            </div>`,
          )
          .join("")}
        <div class="arch-arrow" style="left:1.9in;top:1.64in">&#9660;</div>
        <div class="arch-arrow" style="left:4.97in;top:1.64in">&#9660;</div>
      </div>
      <p class="note">${escapeHtml(data.note)}</p>
    </section>`;
  }

  if (data.kind === "closing") {
    return `<section class="slide">
      ${chrome}
      <p class="eyebrow">${escapeHtml(data.kicker)}</p>
      <h2>${escapeHtml(data.title)}</h2>
      <div class="rule"></div>
      <ul class="bullets">${data.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p class="thanks">Thank you</p>
    </section>`;
  }

  return `<section class="slide">
    ${chrome}
    <p class="eyebrow">${escapeHtml(data.kicker)}</p>
    <h2>${escapeHtml(data.title)}</h2>
    <div class="rule"></div>
    <div class="content-grid">
      <ul class="bullets">${data.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      ${
        data.image
          ? `<figure><img src="${path.relative(outDir, path.join(root, data.image)).replaceAll("\\", "/")}" alt="" /><figcaption>${escapeHtml(data.caption || "")}</figcaption></figure>`
          : ""
      }
    </div>
  </section>`;
}

const slidesHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>ScanVault — Presentation</title>
<style>
  @page { size: 13.333in 7.5in; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #07080c; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #e9ebef; }
  .slide {
    position: relative; width: 13.333in; height: 7.5in; overflow: hidden;
    padding: 0.55in 0.7in; background: #0b0e15; break-after: page; page-break-after: always;
  }
  .slide::after {
    content: ""; position: absolute; right: -1.1in; top: -1.4in; width: 3.9in; height: 3.9in;
    border: 1px solid #262b37; border-radius: 50%;
  }
  .kicker { display: flex; justify-content: space-between; font-size: 8.5pt; letter-spacing: 2.2pt; color: #f5b02e; font-weight: 700; }
  .kicker span:last-child { color: #8a93a5; letter-spacing: 1pt; }
  .eyebrow { margin: 0.32in 0 0.1in; font-size: 9pt; letter-spacing: 1.8pt; text-transform: uppercase; color: #f5b02e; font-weight: 700; }
  h1 { font-size: 52pt; line-height: 1.02; margin: 0; letter-spacing: -0.02em; }
  h2 { font-size: 27pt; line-height: 1.1; margin: 0; max-width: 11.6in; letter-spacing: -0.01em; }
  h3 { font-size: 14pt; margin: 0; }
  .subtitle { font-size: 19pt; color: #c3c9d4; margin: 0.16in 0 0; }
  .cover-text { font-size: 11.5pt; color: #8a93a5; max-width: 8.4in; line-height: 1.55; margin: 0.22in 0 0; }
  .cover-meta { position: absolute; bottom: 0.62in; display: flex; gap: 0.35in; font-size: 9.5pt; color: #8a93a5; }
  .mark {
    position: absolute; right: 0.95in; top: 2.1in; width: 2in; height: 2in; border-radius: 50%;
    background: #1a1508; border: 1px solid rgba(245,176,46,.6); color: #f5b02e;
    display: grid; place-items: center; font-size: 34pt; font-weight: 700;
  }
  .slide--cover::after { display: none; }
  .glow { position: absolute; inset: auto -2in -2.6in auto; width: 6in; height: 5in; background: radial-gradient(circle, rgba(245,176,46,.22), transparent 65%); }
  .rule { width: 0.85in; height: 3px; background: #f5b02e; margin: 0.18in 0 0.26in; }
  ul { margin: 0; padding-left: 0.22in; }
  li { margin-bottom: 0.13in; font-size: 13pt; line-height: 1.45; color: #c3c9d4; }
  .content-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 0.45in; align-items: start; }
  figure { margin: 0; }
  figure img { width: 100%; max-height: 3.55in; object-fit: contain; border: 1px solid #262b37; border-radius: 6px; background: #0b0e15; }
  figcaption { font-size: 8.5pt; color: #8a93a5; font-style: italic; margin-top: 0.08in; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5in; }
  .note { position: absolute; bottom: 0.7in; font-size: 9pt; color: #8a93a5; font-style: italic; margin: 0; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.28in; margin-top: 0.12in; }
  .card { border: 1px solid #262b37; border-radius: 8px; padding: 0.22in; background: #141822; }
  .avatar { width: 0.46in; height: 0.46in; border-radius: 50%; background: #123a4a; border: 1px solid rgba(245,176,46,.6); color: #f5b02e; display: grid; place-items: center; font-weight: 700; font-size: 13pt; }
  .card h3 { margin-top: 0.14in; }
  .role { font-size: 8pt; color: #f5b02e; margin: 0.03in 0 0.14in; }
  .card li { font-size: 9.5pt; margin-bottom: 0.06in; }
  table { width: 100%; border-collapse: collapse; margin-top: 0.1in; font-size: 11pt; }
  th, td { text-align: left; padding: 0.12in 0.14in; border: 1px solid #262b37; color: #c3c9d4; }
  th { background: #f5b02e; color: #1a1205; font-size: 9.5pt; text-transform: uppercase; letter-spacing: 0.8pt; }
  tr:nth-child(even) td { background: #141822; }
  .arch { position: relative; height: 3.4in; }
  .arch-box { position: absolute; border: 1px solid #262b37; border-radius: 6px; background: #141822; padding: 0.12in 0.15in; min-height: 0.95in; }
  .arch-box--accent { background: #221c0b; border-color: #6b5520; }
  .arch-box b { display: block; font-size: 11pt; }
  .arch-box span { display: block; font-size: 8pt; color: #8a93a5; margin-top: 0.05in; }
  .arch-arrow { position: absolute; color: #f5b02e; font-size: 10pt; }
  .thanks { position: absolute; bottom: 0.75in; font-size: 20pt; font-weight: 700; color: #f5b02e; margin: 0; }
  @media screen {
    .slide { margin: 0.3in auto; box-shadow: 0 12px 40px rgba(0,0,0,.45); }
  }
</style>
</head>
<body>
${slides.map(renderSlideHtml).join("\n")}
</body>
</html>`;

const slidesHtmlPath = path.join(outDir, "presentation-slides.html");
fs.writeFileSync(slidesHtmlPath, slidesHtml);
console.log(`Generated ${path.relative(root, slidesHtmlPath)}`);

/* ------------------------------------------------------------ slide PDF -- */

const pdfPage = await browser.newPage();
await pdfPage.goto(pathToFileURL(slidesHtmlPath).href, { waitUntil: "networkidle0" });
await pdfPage.evaluate(async () => {
  if (document.fonts?.ready) await document.fonts.ready;
  await Promise.all(
    [...document.images].map((image) =>
      image.complete
        ? null
        : new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          }),
    ),
  );
});

const slidesPdfPath = path.join(outDir, "Scan-Vault-Presentation.pdf");
await pdfPage.pdf({
  path: slidesPdfPath,
  width: "13.333in",
  height: "7.5in",
  printBackground: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
  preferCSSPageSize: true,
});
await pdfPage.close();
await browser.close();

const pdfSizeKb = Math.round(fs.statSync(slidesPdfPath).size / 1024);
const pdfHeader = fs.readFileSync(slidesPdfPath).subarray(0, 5).toString();
console.log(`Generated ${path.relative(root, slidesPdfPath)} (${pdfSizeKb} KB)`);

if (pdfHeader !== "%PDF-" || pdfSizeKb < 50) {
  console.error("Slide PDF verification failed.");
  process.exitCode = 1;
}

/* ------------------------------------------------------------- checks ---- */

const notesPath = path.join(outDir, "presentation-notes.md");
if (fs.existsSync(notesPath)) {
  console.log(`Speaker notes present: ${path.relative(root, notesPath)}`);
} else {
  console.warn(`Speaker notes missing: ${path.relative(root, notesPath)} (write the markdown file).`);
}

const pptxSizeKb = Math.round(fs.statSync(pptxPath).size / 1024);
if (pptxSizeKb < 100) {
  console.error("PPTX verification failed (unexpectedly small).");
  process.exitCode = 1;
}

console.log(`\nPresentation set: ${slides.length} slides, PPTX ${pptxSizeKb} KB, PDF ${pdfSizeKb} KB.`);
