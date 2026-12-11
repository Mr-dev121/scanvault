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
