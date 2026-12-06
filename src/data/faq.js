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
      "The Flutter application is a working internal build rather than a published store release. The screenshots on this website are real captures from the app, and the live portal is hosted at techstrota.cloud. No store link is claimed because none exists.",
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
  {
    question: "Does the contact form send an email?",
    answer:
      "No. This is a static front end with no backend mail service. The form validates your input and stores the demonstration message in your own browser using localStorage, then tells you clearly that nothing was sent to a server. You can clear the stored demo messages at any time.",
  },
];
