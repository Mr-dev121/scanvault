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
    text: "Use the Android app to capture a clear photograph of a bill, form, receipt or handover document. After reviewing the preview, place the file in the correct folder and upload it directly to your company's secure vault; no desktop computer or complicated scanner setup is required.",
    tag: "Phone app",
  },
  {
    id: "folders",
    icon: "bi-folder2-open",
    title: "Folders inside folders",
    text: "Keep documents organised in a clear folder hierarchy that reflects the way your company works. Create main folders and sub-folders for projects, clients, departments or sites, then open the relevant location whenever you need to scan, search or review a file.",
    tag: "Organised",
  },
  {
    id: "pdf",
    icon: "bi-file-earmark-pdf",
    title: "PDFs made simple",
    text: "Turn a series of clear phone photographs into a PDF that is easy to view, download and share. The document remains linked to the person who created it and to its assigned folder, giving every PDF a consistent and traceable location in ScanVault.",
    tag: "Documents",
  },
  {
    id: "search",
    icon: "bi-search",
    title: "Find anything in seconds",
    text: "Open a user's folders or the relevant company location and search without scrolling through long photo galleries. Name, folder and date information help authorised people quickly find the document they need during a review or audit.",
    tag: "Fast",
  },
  {
    id: "roles",
    icon: "bi-shield-lock",
    title: "3 clear access levels",
    text: "ScanVault separates everyday work and management responsibility into three practical roles. Users capture and manage their own documents, managers supervise their team, and company admins control managers and the wider organisation.",
    tag: "Safe",
  },
  {
    id: "tenancy",
    icon: "bi-diagram-3",
    title: "Each company stays separate",
    text: "Every company operates in a dedicated private workspace with its own users, managers and document storage. Access checks keep one organisation's folders and files isolated from every other organisation in the system.",
    tag: "Private",
  },
  {
    id: "limits",
    icon: "bi-speedometer2",
    title: "Limits you control",
    text: "A company admin assigns each manager a specific user-account limit. The manager can continue creating team members until that allowance is reached, after which the system prevents extra accounts and explains that the limit must be increased.",
    tag: "Control",
  },
  {
    id: "activity",
    icon: "bi-activity",
    title: "See activity at a glance",
    text: "Manager and admin dashboards present key totals in a clear overview, including active users, uploaded photos and storage use. This gives responsible people a fast operational view before they open individual folders or records.",
    tag: "Reports",
  },
  {
    id: "sync",
    icon: "bi-cloud-arrow-up",
    title: "Uploads go straight to the vault",
    text: "Send a confirmed scan to the central document vault from the phone app. ScanVault associates the file with the correct account, folder and company, then provides upload feedback so the user knows when the transfer is complete.",
    tag: "Sync",
  },
];

export const homepageFeatures = features.slice(0, 6);

export const featureTags = ["All", ...new Set(features.map((feature) => feature.tag))];

// Capture flow steps (used in Features page)
export const captureSteps = [
  {
    title: "Pick the folder first",
    text: "Open the destination folder before starting the scan. Selecting the correct company, team, project or document category first ensures that the file is stored consistently and remains easy to find later.",
  },
  {
    title: "Scan or pick a file",
    text: "Capture a new photo with the camera, select an existing image from the gallery or choose a PDF. Review the preview carefully and confirm that the information is readable before continuing.",
  },
  {
    title: "Confirm the upload",
    text: "The app presents a final confirmation screen before transferring the document. You can check the destination once more, then start the upload and wait for a clear success or failure response.",
  },
  {
    title: "Manager and admin can see it",
    text: "After a successful upload, the document becomes available to authorised managers and admins through their existing reporting and review screens, following the user's team and company boundaries.",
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
  { capability: "See another company's files", user: false, manager: true, admin: true },
];


// FAQ

export const faqs = [
  {
    question: "What is ScanVault?",
    answer:
      "ScanVault helps teams get rid of paper chaos. You scan documents with your phone, save them in neat folders, and your manager and admin can check them in one safe place online.",
  },
  {
    question: "Which problem does ScanVault solve?",
    answer:
      "Paper documents usually end up as messy photos on personal phones — 'IMG_2041' with no folder, no owner and no control over who sees them. When someone leaves, their files leave too. ScanVault puts every scan in one organised place, with clear folders and clear access.",
  },
  {
    question: "What is document scanning?",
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
    question: "What is ScanVault built with?",
    answer:
      "The phone app is built with Flutter (for Android). The online dashboards use Laravel, with MySQL for data and safe sign-in tokens. This website is built separately with React.",
  },
  {
    question: "How do the parts work together?",
    answer:
      "Simple chain: the admin adds a manager and sets a limit → the manager adds team users → a user scans documents into folders on their phone → everything uploads to the vault → manager and admin see the files in their dashboards, each only their own.",
  },
  {
    question: "Is the mobile application available for download?",
    answer:
      "Yes! ScanVault is live on Google Play for Android. Search 'ScanVault' by Techstrota, or tap the Google Play button on this site. Sign in with the account your manager gave you. All screenshots here are real photos of the app.",
  },
  {
    question: "Where does this website run?",
    answer:
      "This website is a lightweight showcase page, so it loads fast on any host. The real ScanVault app and dashboards run on a PHP server with a database (techstrota.cloud), because they need to store your files safely.",
  },
  {
    question: "Are the numbers on this site real?",
    answer:
      "ScanVault currently manages 1.2 million photos. Every product photo on this site is a real screenshot of the app or dashboard.",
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