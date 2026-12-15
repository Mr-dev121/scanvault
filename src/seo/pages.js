/*
  ==========================================================================
  ONE LIST OF PUBLIC PAGES: TITLE AND SEARCH DESCRIPTION
  ==========================================================================

  The Seo component reads this list on every route change, and the build
  writes sitemap.xml from it. Add a page here once, and both stay correct.
*/

export const SITE_NAME = "ScanVault";
export const SITE_OWNER = "Techstrota";

/* Used for the canonical link, Open Graph tags and sitemap.xml. Set
   VITE_SITE_URL in frontend/.env.local for the live site. Without it the
   code uses the address the visitor opened. */
export const SITE_URL_FALLBACK = "http://localhost:5173";

export const SOCIAL_PROFILES = [
  "https://www.instagram.com/techstrota/",
  "https://www.facebook.com/people/Tech-Strota/61550062532070/",
  "https://www.linkedin.com/company/techstrota/",
  "https://x.com/techstrota",
  "https://www.youtube.com/@techstrota",
];

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.techstrota.scanvault.business";

export const PAGES = [
  {
    path: "/",
    title: "ScanVault — Smart Document Scanning & Management",
    description:
      "ScanVault turns paper into a safe online vault. Scan with your phone, keep neat folders, and let your manager and admin check documents in web dashboards.",
    priority: "1.0",
  },
  {
    path: "/about",
    title: "About ScanVault — Project Background & Scope",
    description:
      "About the ScanVault project: why paper files slow a team down, what the phone app and web dashboards do, and the tools used to build it.",
    priority: "0.7",
  },
  {
    path: "/features",
    title: "Features — ScanVault Document Scanning Ecosystem",
    description:
      "See what ScanVault does: phone scanning, clean folders, fast search and clear access for users, managers and admins — from scan to check.",
    priority: "0.9",
  },
  {
    path: "/modules",
    title: "Modules — User, Manager and Admin Workspaces",
    description:
      "The three ScanVault workspaces in one place: the user's phone app, the manager's team portal and the admin control centre. See who does what.",
    priority: "0.8",
  },
  {
    path: "/features/mobile-app",
    title: "Mobile App Features — ScanVault Capture & Folders",
    description:
      "How the ScanVault mobile app works: sign in, scan papers, pick a folder, upload and confirm. Real app screens and simple steps for every user.",
    priority: "0.8",
  },
  {
    path: "/features/admin-dashboard",
    title: "Admin Dashboard Features — ScanVault Control Centre",
    description:
      "A tour of the ScanVault admin dashboard: usage totals, the manager list, user limits and one-tap account creation, with real screenshots.",
    priority: "0.7",
  },
  {
    path: "/modules/user",
    title: "User Module — Personal Document Workspace",
    description:
      "The user workspace: scan a paper, save it in a folder and find it again. Your own documents stay private — only you and your team's managers see them.",
    priority: "0.7",
  },
  {
    path: "/modules/manager",
    title: "Manager Module — Team Documents & Activity",
    description:
      "The manager workspace: create team users, watch the user limit and check only your own team's documents in one clear web portal.",
    priority: "0.7",
  },
  {
    path: "/modules/admin",
    title: "Admin Module — Organisation, Roles & Guardrails",
    description:
      "The admin module: create managers, set a user limit for each, and view every document in your company. Other companies stay invisible.",
    priority: "0.7",
  },
  {
    path: "/gallery",
    title: "Gallery — Real ScanVault Screenshots",
    description:
      "Real ScanVault screens from the admin panel, the manager panel and the mobile app. Every photo is added by the team in the admin gallery.",
    priority: "0.6",
  },
  {
    path: "/faq",
    title: "FAQ — ScanVault Frequently Asked Questions",
    description:
      "Answers about ScanVault: how scanning works, who can see a document, how accounts are made and how to start on your phone.",
    priority: "0.6",
  },
  {
    path: "/contact",
    title: "Contact — Talk to the ScanVault Team",
    description:
      "Contact the ScanVault team at Techstrota. Send a message, email info@techstrota.com or call +91 81288 40055. We answer your questions about the app.",
    priority: "0.6",
  },
];

/* The list the sitemap should contain. */
export const SITEMAP_PATHS = PAGES.map((page) => page.path);
