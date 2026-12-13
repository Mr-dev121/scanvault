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
    tier: "Level 3",
    name: "User Module",
    icon: "bi-phone",
    preview: "Phone app workspace",
    summary:
      "Works from the phone app: scan papers, make folders and upload files to the vault. Sees only their own files.",
    points: [
      "My documents and folders",
      "Scan with the camera or upload a file",
      "Search by name, folder or date",
      "Profile and settings",
    ],
  },
  {
    slug: "manager",
    tier: "Level 2",
    name: "Manager Module",
    icon: "bi-people",
    preview: "Team workspace",
    summary:
      "Creates accounts for the team, checks the documents they upload, and stays inside the limit set by the admin.",
    points: [
      "Team dashboard with usage",
      "Create and manage team users",
      "See, check and download photos",
      "Reports for their own team only",
    ],
  },
  {
    slug: "admin",
    tier: "Level 1",
    name: "Admin Module",
    icon: "bi-buildings",
    preview: "Whole company control",
    summary:
      "Runs the whole company: creates managers, sets limits and can check every document in the company.",
    points: [
      "Company dashboard and totals",
      "Create managers and set limits",
      "See all user photos and backups",
      "Permissions and settings",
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
    title: "Scan papers with your phone",
    text: "Take a photo of the paper, check it looks clear, and save it in the right folder. No computer needed.",
    tag: "Phone app",
  },
  {
    id: "folders",
    icon: "bi-folder2-open",
    title: "Folders inside folders",
    text: "Put every file in a folder — and sub-folders inside it. Site A, Client B, Finance: every team gets its own tidy space.",
    tag: "Organised",
  },
  {
    id: "pdf",
    icon: "bi-file-earmark-pdf",
    title: "PDFs made simple",
    text: "Scanned pages are saved as PDFs too, ready to view, download or share from the phone.",
    tag: "Documents",
  },
  {
    id: "search",
    icon: "bi-search",
    title: "Find anything in seconds",
    text: "Search by file name, folder or date. No more scrolling through hundreds of photos.",
    tag: "Fast",
  },
  {
    id: "roles",
    icon: "bi-shield-lock",
    title: "3 clear access levels",
    text: "Users scan, managers check, admins control. Everyone sees only what they are allowed to see.",
    tag: "Safe",
  },
  {
    id: "tenancy",
    icon: "bi-diagram-3",
    title: "Each company stays separate",
    text: "Every company's files live in their own private area. One company can never see another's documents.",
    tag: "Private",
  },
  {
    id: "limits",
    icon: "bi-speedometer2",
    title: "Limits you control",
    text: "The admin sets how many users each manager can add. When the limit is full, new accounts stop — with a clear message why.",
    tag: "Control",
  },
  {
    id: "activity",
    icon: "bi-activity",
    title: "See activity at a glance",
    text: "Dashboards show users, photos and storage in one view, so managers can report in seconds.",
    tag: "Reports",
  },
  {
    id: "sync",
    icon: "bi-cloud-arrow-up",
    title: "Uploads go straight to the vault",
    text: "Files upload safely to the central vault, and you get a confirmation when each upload is done.",
    tag: "Sync",
  },
];

export const homepageFeatures = features.slice(0, 6);

export const featureTags = ["All", ...new Set(features.map((feature) => feature.tag))];

// Capture flow steps (used in Features page)
export const captureSteps = [
  {
    title: "Pick the folder first",
    text: "Choose where the file belongs before you scan. Every file starts in the right place.",
  },
  {
    title: "Scan or pick a file",
    text: "Take a photo, choose from your gallery, or pick a PDF. Check the preview, then save.",
  },
  {
    title: "Confirm the upload",
    text: "The app asks you to confirm, uploads the file, and tells you how many files were sent.",
  },
  {
    title: "Manager and admin can see it",
    text: "The file appears in their dashboards right away — counted by user, folder and company.",
  },
];

// Capability matrix (used in Features page)
export const capabilities = [
  { capability: "Scan documents with the camera", user: true, manager: false, admin: false },
  { capability: "Create and open folders", user: true, manager: true, admin: true },
  { capability: "Create manager or user accounts", user: false, manager: "Own users", admin: true },
  { capability: "Download and check uploaded files", user: "Own files", manager: "Own team", admin: "Whole company" },
  { capability: "Set user limits", user: false, manager: false, admin: true },
  { capability: "Move a user to another company", user: false, manager: false, admin: true },
  { capability: "See another company's files", user: false, manager: false, admin: false },
];

// ============================================================
// FAQ
// ============================================================
export const faqs = [
  {
    question: "What is ScanVault?",
    answer:
      "ScanVault helps teams get rid of paper chaos. You scan documents with your phone, save them in neat folders, and your manager and admin can check them in one safe place online.",
  },
  {
    question: "What problem does ScanVault solve?",
    answer:
      "Paper documents usually end up as messy photos on personal phones — 'IMG_2041' with no folder, no owner and no control over who sees them. When someone leaves, their files leave too. ScanVault puts every scan in one organised place, with clear folders and clear access.",
  },
  {
    question: "What exactly is document scanning?",
    answer:
      "Point your phone camera at a paper document, take the photo, check it looks clear, and save it into a folder. That's it — the paper is now a safe digital file you can search, download and share.",
  },
  {
    question: "What is the User Module?",
    answer:
      "This is the phone app. A user signs in, opens their folders, scans or uploads documents, searches their own files and updates their profile. Users never see admin screens.",
  },
  {
    question: "What is the Manager Module?",
    answer:
      "This is the team lead's online workspace. A manager creates accounts for their team (up to their limit) and checks the documents their team uploads. Managers only ever see their own team.",
  },
  {
    question: "What is the Admin Module?",
    answer:
      "This is the top level — the company boss's workspace. The admin creates managers, sets limits, adds users to the company and can check every document. They still cannot see other companies.",
  },
  {
    question: "Which technologies are used in ScanVault?",
    answer:
      "The phone app is built with Flutter (for Android). The online dashboards use Laravel, with MySQL for data and safe sign-in tokens. This website is built separately with React.",
  },
  {
    question: "How does the system work end to end?",
    answer:
      "Simple chain: the admin adds a manager and sets a limit → the manager adds team users → a user scans documents into folders on their phone → everything uploads to the vault → manager and admin see the files in their dashboards, each only their own.",
  },
  {
    question: "Is the mobile application available for download?",
    answer:
      "Yes! ScanVault is live on Google Play for Android. Search 'ScanVault' by Techstrota, or tap the Google Play button on this site. Sign in with the account your manager gave you. All screenshots here are real photos of the app.",
  },
  {
    question: "How is this project deployed?",
    answer:
      "This website is a lightweight showcase page, so it loads fast on any host. The real ScanVault app and dashboards run on a PHP server with a database (techstrota.cloud), because they need to store your files safely.",
  },
  {
    question: "Are the dashboard numbers on this website real?",
    answer:
      "The big numbers on this site come from the ScanVault product plan. Anything you can click and try (like the limit demo) uses sample data and says so. Every product photo is a real screenshot of the app or dashboard.",
  },
];

// ============================================================
// ABOUT PAGE DATA
// ============================================================
export const aboutObjectives = [
  {
    title: "Turn paper into digital files",
    text: "Take a photo of any paper document and keep it in one safe place. Bills, signed forms and handovers are never lost when a phone or team member leaves.",
  },
  {
    title: "Everything in its place",
    text: "Every scan goes into a folder — company, team, user — so files are easy to find and never scattered across personal phones.",
  },
  {
    title: "Private for every company",
    text: "Each person sees only the files they are allowed to see. One company can never open another company's documents.",
  },
];

export const aboutInScope = [
  "Phone app: scan, folders, search and upload.",
  "Online dashboards for admins and managers.",
  "Safe access: users, managers and admins each see only their work.",
  "User limits and usage reports for every manager.",
  "This website, with guides and presentation files.",
  "Android app live on Google Play.",
];

export const aboutOutOfScope = [
  "No automatic text reading (OCR) from scanned pages yet.",
  "No payments or subscriptions inside ScanVault.",
  "No desktop app — phone and web only.",
  "No offline mode yet.",
];

export const aboutStackRows = [
  {
    layer: "Phone app",
    tech: "Flutter (Dart)",
    why: "One app code that works on Android phones, with easy access to the camera and files.",
  },
  {
    layer: "Web portal",
    tech: "Laravel + Filament",
    why: "Builds the admin and manager dashboards quickly, with strong safety checks.",
  },
  {
    layer: "Database",
    tech: "MySQL",
    why: "Keeps users, companies, folders and files neatly organised.",
  },
  {
    layer: "Connection",
    tech: "Laravel REST API",
    why: "The phone app and the dashboards talk to the same safe system.",
  },
  {
    layer: "Safe sign-in",
    tech: "Laravel Sanctum",
    why: "Safe sign-in for the app and the dashboards.",
  },
  {
    layer: "File storage",
    tech: "Laravel storage drivers",
    why: "Uploaded files are kept private — only the right people can open them.",
  },
  {
    layer: "This website",
    tech: "React + Vite + Bootstrap 5",
    why: "A fast showcase website, separate from the main ScanVault system.",
  },
];

export const aboutReferences = [
  {
    label: "ScanVault live system (techstrota.cloud)",
    href: "https://techstrota.cloud",
    note: "The live ScanVault system.",
  },
  {
    label: "Flutter guide",
    href: "https://docs.flutter.dev",
    note: "Guide for building the phone app.",
  },
  {
    label: "Laravel guide",
    href: "https://laravel.com/docs",
    note: "Guide for the online system.",
  },
  {
    label: "Filament guide",
    href: "https://filamentphp.com/docs",
    note: "Guide for the admin dashboards.",
  },
  {
    label: "Laravel Sanctum",
    href: "https://laravel.com/docs/sanctum",
    note: "How safe sign-in works in the app.",
  },
  {
    label: "MySQL guide",
    href: "https://dev.mysql.com/doc",
    note: "The database that stores everything.",
  },
  {
    label: "React guide",
    href: "https://react.dev",
    note: "Used to build this website.",
  },
  {
    label: "Vite guide",
    href: "https://vite.dev/guide",
    note: "Builds this website fast.",
  },
  {
    label: "Bootstrap 5 guide",
    href: "https://getbootstrap.com/docs/5.3",
    note: "Helps make the website look good on phones.",
  },
  {
    label: "Netlify guide",
    href: "https://docs.netlify.com",
    note: "Hosts this showcase website.",
  },
];