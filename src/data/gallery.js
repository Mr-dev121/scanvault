export const galleryCategories = ["All", "Mobile App", "Admin Portal"];

export const galleryItems = [
  {
    id: "mobile-welcome",
    title: "Welcome screen",
    category: "Mobile App",
    type: "Screenshot",
    src: "/assets/images/mobile-app/mobile-welcome-screen.jpeg",
    caption:
      "Real capture from the Flutter app: branded welcome screen with a single login entry point.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-login",
    title: "Token-based login",
    category: "Mobile App",
    type: "Screenshot",
    src: "/assets/images/mobile-app/mobile-login-screen.jpeg",
    caption:
      "Real capture: email and password sign-in. The app exchanges credentials for a Sanctum token before any folder data is requested.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-folders",
    title: "Folder navigator",
    category: "Mobile App",
    type: "Screenshot",
    src: "/assets/images/mobile-app/mobile-folder-list.jpeg",
    caption:
      "Real capture: nested folders with subfolder, image, video and PDF counts. Edit, share and delete actions sit on each folder card.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-upload",
    title: "Upload confirmation",
    category: "Mobile App",
    type: "Screenshot",
    src: "/assets/images/mobile-app/mobile-upload-confirmation.jpeg",
    caption:
      "Real capture: the app asks for confirmation before pushing queued media to the server, then reports the result in the sync tab.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-selection",
    title: "Batch photo selection",
    category: "Mobile App",
    type: "Screenshot",
    src: "/assets/images/mobile-app/mobile-batch-selection.jpeg",
    caption:
      "Real capture: several images selected inside a folder, ready to upload as one confirmed batch.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "admin-dashboard",
    title: "Admin dashboard & usage chart",
    category: "Admin Portal",
    type: "Screenshot",
    src: "/assets/images/admin-module/admin-dashboard-usage.jpeg",
    caption:
      "Real portal capture: used versus remaining capacity chart and the manager usage list with max limit, used and remaining columns.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-create-user",
    title: "Create user form",
    category: "Admin Portal",
    type: "Screenshot",
    src: "/assets/images/admin-module/admin-create-user-form.jpeg",
    caption:
      "Real portal capture: name, email, password, role and max limit fields, with the available limit shown below the form.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-manager-filled",
    title: "Creating a manager account",
    category: "Admin Portal",
    type: "Screenshot",
    src: "/assets/images/admin-module/admin-create-manager-filled.jpeg",
    caption:
      "Real portal capture: the same form completed for a manager with a max limit of four users.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-limit",
    title: "Creation limit reached",
    category: "Admin Portal",
    type: "Screenshot",
    src: "/assets/images/admin-module/admin-creation-limit-reached.jpeg",
    caption:
      "Real portal capture: when the available limit reaches zero the guardrail blocks the form and asks the admin to contact the super admin.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-manager-list",
    title: "Manager list",
    category: "Admin Portal",
    type: "Screenshot",
    src: "/assets/images/admin-module/admin-manager-list.jpeg",
    caption:
      "Real portal capture: searchable manager table with email, maximum limit, edit and delete actions.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-user-photos",
    title: "User photo explorer",
    category: "Admin Portal",
    type: "Screenshot",
    src: "/assets/images/admin-module/admin-user-photos.jpeg",
    caption:
      "Real portal capture: user cards with per-user photo totals and a folder search bar for drilling into a user's media.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-assign-user",
    title: "Assign user to company",
    category: "Admin Portal",
    type: "Screenshot",
    src: "/assets/images/admin-module/admin-assign-user-company.jpeg",
    caption:
      "Real portal capture: tenant assignment screen used to move an existing account into a company workspace.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
];
