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
