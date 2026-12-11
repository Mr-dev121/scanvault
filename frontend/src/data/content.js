/**
 * ScanVault - Consolidated Content Data
 *
 * This file is the single source of truth for all shared content data.
 * Pages and components should import from here rather than duplicating data.
 */

// ============================================================
// MODULES
// ============================================================
export const modules = [
  {
    slug: "user",
    tier: "Tier 03",
    name: "User Module",
    icon: "bi-phone",
    preview: "Mobile capture workspace",
    summary:
      "The application user works from the mobile app: capture documents, build nested folders and upload media to the vault.",
    points: [
      "Personal document list and folders",
      "Camera capture and upload flow",
      "Search, categories and previews",
      "Profile, settings and secure access",
    ],
  },
  {
    slug: "manager",
    tier: "Tier 02",
    name: "Manager Module",
    icon: "bi-people",
    preview: "Team workspace",
    summary:
      "Managers provision their field staff, monitor uploaded documents and review activity inside their assigned sub-tenant.",
    points: [
      "Manager dashboard and usage chart",
      "Create and manage users",
      "Browse, review and download photos",
      "Reports limited to their own scope",
    ],
  },
  {
    slug: "admin",
    tier: "Tier 01",
    name: "Admin Module",
    icon: "bi-buildings",
    preview: "Organisation control",
    summary:
      "The company admin configures managers, allocates creation capacity and audits the whole organisation from the Laravel Filament portal.",
    points: [
      "Company-wide dashboard and metrics",
      "Create managers and assign limits",
      "User photo explorer and backups",
      "Permissions, settings and guardrails",
    ],
  },
];

export const modulePages = {
  user: {
    path: "/modules/user",
    screenshotFolder: "user-module",
  },
  manager: {
    path: "/modules/manager",
    screenshotFolder: "manager-module",
  },
  admin: {
    path: "/modules/admin",
    screenshotFolder: "admin-module",
  },
};

// ============================================================
// FEATURES
// ============================================================
export const features = [
  {
    id: "scanning",
    icon: "bi-camera",
    title: "Document scanning & capture",
    text: "Capture paper documents with the mobile camera, preview the result and save a clean copy into the right folder without touching a desktop.",
    tag: "Mobile app",
  },
  {
    id: "folders",
    icon: "bi-folder2-open",
    title: "Nested folder structure",
    text: "Organise every capture in a folder and subfolder hierarchy, so a site team, department or client always has its own clearly separated space.",
    tag: "Organisation",
  },
  {
    id: "pdf",
    icon: "bi-file-earmark-pdf",
    title: "PDF document handling",
    text: "Store and preview scanned documents as PDFs alongside images, with download and sharing actions available from the mobile app.",
    tag: "Documents",
  },
  {
    id: "search",
    icon: "bi-search",
    title: "Search & filtering",
    text: "Find a document quickly by name, folder or upload date. The portal explorer filters the tree instead of scrolling through everything.",
    tag: "Productivity",
  },
  {
    id: "roles",
    icon: "bi-shield-lock",
    title: "Three-tier role access",
    text: "Admin, Manager and User each receive their own workspace, with navigation and actions limited to what their role is allowed to reach.",
    tag: "Security",
  },
  {
    id: "tenancy",
    icon: "bi-diagram-3",
    title: "Company-level isolation",
    text: "Each company works inside its own tenant boundary. Queries are scoped at the data layer, so one organisation cannot browse another.",
    tag: "Architecture",
  },
  {
    id: "limits",
    icon: "bi-speedometer2",
    title: "Capacity guardrails",
    text: "Admins assign a manager creation quota and a photo limit. When the allowance is used up, the portal blocks new records and explains why.",
    tag: "Governance",
  },
  {
    id: "activity",
    icon: "bi-activity",
    title: "Activity & usage overview",
    text: "Dashboards summarise users, photos, storage usage and recent actions so managers can report on their workspace at a glance.",
    tag: "Reporting",
  },
  {
    id: "sync",
    icon: "bi-cloud-arrow-up",
    title: "Centralised uploads",
    text: "The app queues captured media and uploads it to the secure central store, with auto-upload and confirmation feedback built into the flow.",
    tag: "Sync",
  },
];

export const homepageFeatures = features.slice(0, 6);

export const featureTags = ["All", ...new Set(features.map((feature) => feature.tag))];

// Capture flow steps (used in Features page)
export const captureSteps = [
  {
    title: "Choose the destination folder",
    text: "The user opens an existing folder or creates a subfolder before capturing, so every file starts in the right place.",
  },
  {
    title: "Capture or select media",
    text: "Camera scanning, a gallery upload or a PDF selection all go into the same queue, with a preview before saving.",
  },
  {
    title: "Confirm and upload",
    text: "The app shows a confirmation dialog and then reports how many files were sent to the server.",
  },
  {
    title: "Review in the portal",
    text: "Managers and admins see the new documents in their own scope, with counts by user, folder and company.",
  },
];

// Capability matrix (used in Features page)
export const capabilities = [
  { capability: "Capture documents with the camera", user: true, manager: false, admin: false },
  { capability: "Create and browse nested folders", user: true, manager: true, admin: true },
  { capability: "Create manager or user accounts", user: false, manager: "Own users", admin: true },
  { capability: "Download and review uploaded media", user: "Own files", manager: "Own team", admin: "Whole company" },
  { capability: "Allocate capacity limits", user: false, manager: false, admin: true },
  { capability: "Assign users to a company", user: false, manager: false, admin: true },
  { capability: "See another company's data", user: false, manager: false, admin: false },
];

// ============================================================
// FAQ
// ============================================================
export const faqs = [
  {
    question: "What is ScanVault?",
    answer:
      "ScanVault is a document scanning and management ecosystem built around two parts: a Flutter mobile application for capturing and uploading documents, and a Laravel Filament web portal for managing them. It is designed for organisations that need folder-based document storage with clear role separation.",
  },
  {
    question: "What problem does ScanVault solve?",
    answer:
      "Field teams usually collect paper documents and photos on individual phones. That leaves no central record, no folder structure and no control over who can see what. ScanVault centralises those captures, keeps them inside an organised hierarchy and limits access by role and company.",
  },
  {
    question: "What exactly is document scanning?",
    answer:
      "In this project, scanning means using the mobile camera to capture a document, reviewing the captured image or PDF, and saving it into a chosen folder. The captured file then becomes a document record that can be previewed, downloaded or shared from the app.",
  },
  {
    question: "What is the User Module?",
    answer:
      "The User Module is the mobile application experience. A user signs in, browses their allowed folders, captures or uploads documents, searches their own library, and manages their profile. Users have no access to any administrator screens.",
  },
  {
    question: "What is the Manager Module?",
    answer:
      "The Manager Module is a portal workspace for team leads. A manager creates accounts for their field staff within an assigned capacity, then reviews the documents those users upload. Managers only see their own group — not other managers' teams.",
  },
  {
    question: "What is the Admin Module?",
    answer:
      "The Admin Module is the top level of the portal. A company admin creates managers, allocates limits, assigns users to companies and audits all documents within that company. The admin cannot cross into another company's data.",
  },
  {
    question: "Which technologies are used in ScanVault?",
    answer:
      "The mobile app is built with Flutter for Android. The dashboard and API use Laravel with the Filament admin panel, MySQL for data, Laravel Sanctum for token authentication and Laravel storage drivers for files. This showcase website is a separate React, Vite and Bootstrap 5 project.",
  },
  {
    question: "How does the system work end to end?",
    answer:
      "An admin creates a manager with a capacity limit, the manager creates user accounts, and a user signs into the mobile app to capture documents into folders. The app uploads them through the authenticated API into storage, and the manager and admin portals read that same data through role-scoped queries.",
  },
  {
    question: "Is the mobile application available for download?",
    answer:
      "Yes. The Flutter application is live on Google Play for Android. The screenshots on this website are real captures from the app, and the live portal is hosted at techstrota.cloud.",
  },
  {
    question: "How is this project deployed?",
    answer:
      "This showcase website is a static React build deployed to Netlify with an SPA redirect so every route works on refresh. The Laravel portal requires a PHP host with MySQL and file storage — Netlify cannot run it, so the two deployments are documented separately.",
  },
  {
    question: "Are the dashboard numbers on this website real?",
    answer:
      "The marketing figures come from the ScanVault product brief. The interactive demos on this site use sample demonstration data and are labelled as demos. Every image of the product is a real capture from the actual portal or app and is labelled as a screenshot.",
  },
];

// ============================================================
// ABOUT PAGE DATA
// ============================================================
export const aboutObjectives = [
  {
    title: "Make your documents digital",
    text: "Capture paper documents with a phone camera and keep them in one central place, so no invoice or signed handover is lost when a device or an employee leaves.",
  },
  {
    title: "Organise everything in folders",
    text: "Every scan is saved into a company, manager and user folder that mirrors how the team really works, instead of being scattered across personal phone galleries.",
  },
  {
    title: "Keep each company private",
    text: "Role-based access and company isolation mean each person sees only the documents they are allowed to see, and one organisation can never read another's files.",
  },
];

export const aboutInScope = [
  "Flutter mobile capture, folder navigation and upload confirmation.",
  "Laravel Filament portal with admin and manager dashboards.",
  "Role-based access control with company-level isolation.",
  "Capacity guardrails and per-manager usage reporting.",
  "This React showcase website with documentation and presentation assets.",
];

export const aboutOutOfScope = [
  "OCR text extraction from scanned pages.",
  "Real payment, billing or subscription handling.",
  "Store publication of the Flutter application.",
  "Production email delivery from this website's contact form.",
  "Native desktop or offline-first synchronisation.",
];

export const aboutStackRows = [
  {
    layer: "Mobile application",
    tech: "Flutter (Dart)",
    why: "One Flutter codebase drives the Android build, with direct access to camera and file storage.",
  },
  {
    layer: "Web portal",
    tech: "Laravel + Filament",
    why: "Filament generates admin resources, tables and forms quickly while keeping Laravel policies in control.",
  },
  {
    layer: "Database",
    tech: "MySQL",
    why: "Relational structure fits users, companies, folders and document ownership cleanly.",
  },
  {
    layer: "API",
    tech: "Laravel REST API",
    why: "The mobile app talks to the same domain logic the portal uses, through JSON endpoints.",
  },
  {
    layer: "Authentication",
    tech: "Laravel Sanctum",
    why: "Issues tokens for the app and session guards for the portal without a separate auth service.",
  },
  {
    layer: "File storage",
    tech: "Laravel storage drivers",
    why: "Uploaded media lives behind scoped URLs rather than public directories.",
  },
  {
    layer: "Showcase website",
    tech: "React + Vite + Bootstrap 5",
    why: "A fast static marketing site with real routing, separate from the Laravel deployment.",
  },
];

export const aboutReferences = [
  {
    label: "ScanVault production portal (techstrota.cloud)",
    href: "https://techstrota.cloud",
    note: "Live Laravel Filament deployment referenced by the project brief.",
  },
  {
    label: "Flutter documentation",
    href: "https://docs.flutter.dev",
    note: "Framework reference for the mobile application.",
  },
  {
    label: "Laravel documentation",
    href: "https://laravel.com/docs",
    note: "Framework reference for the API and portal.",
  },
  {
    label: "Filament documentation",
    href: "https://filamentphp.com/docs",
    note: "Admin panel resources, forms and tables.",
  },
  {
    label: "Laravel Sanctum",
    href: "https://laravel.com/docs/sanctum",
    note: "Token authentication used by the mobile app.",
  },
  {
    label: "MySQL reference manual",
    href: "https://dev.mysql.com/doc",
    note: "Relational database engine.",
  },
  {
    label: "React documentation",
    href: "https://react.dev",
    note: "Library used for this showcase website.",
  },
  {
    label: "Vite guide",
    href: "https://vite.dev/guide",
    note: "Development server and production build tool.",
  },
  {
    label: "Bootstrap 5 documentation",
    href: "https://getbootstrap.com/docs/5.3",
    note: "Responsive grid and base components.",
  },
  {
    label: "Netlify documentation",
    href: "https://docs.netlify.com",
    note: "Static hosting and SPA redirect configuration.",
  },
];