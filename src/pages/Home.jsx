import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import StatCounter from "../components/StatCounter.jsx";

/* ------------------------------------------------------------------
   HOME PAGE
   Every section on this page lives in this one file so it is easy to
   read, change and explain. Shared design pieces (Button, CTA,
   SectionTitle, Reveal, StatCounter) stay in src/components.
------------------------------------------------------------------- */

const homepageFeatures = [
  {
    id: "scanning",
    icon: "bi-camera",
    title: "Scan with your phone",
    text: "Capture a paper document, check the preview, and save it straight into the right folder.",
    tag: "Mobile app",
  },
  {
    id: "folders",
    icon: "bi-folder2-open",
    title: "Folders that make sense",
    text: "Keep every file in a company, team or project folder so nobody has to search a phone gallery.",
    tag: "Organisation",
  },
  {
    id: "search",
    icon: "bi-search",
    title: "Find any document fast",
    text: "Search by document name, folder or date instead of scrolling through hundreds of files.",
    tag: "Productivity",
  },
  {
    id: "roles",
    icon: "bi-shield-lock",
    title: "Three clear access levels",
    text: "Users capture, managers review, and admins control the company. Each role sees only its own work.",
    tag: "Security",
  },
  {
    id: "limits",
    icon: "bi-speedometer2",
    title: "Capacity you can control",
    text: "Admins set a user limit for every manager. When the limit is full, the portal stops new accounts.",
    tag: "Governance",
  },
];

const modules = [
  {
    slug: "user",
    tier: "Tier 03",
    name: "User Module",
    icon: "bi-phone",
    preview: "Mobile capture workspace",
    summary:
      "The user works from the mobile app: scan documents, create folders and upload files to the vault.",
    points: [
      "Personal document list and folders",
      "Camera scan and upload flow",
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
      "Managers create field accounts, review team uploads and stay inside the limit given by the admin.",
    points: [
      "Manager dashboard and usage totals",
      "Create and manage team users",
      "Browse, review and download photos",
      "Reports limited to their own team",
    ],
  },
  {
    slug: "admin",
    tier: "Tier 01",
    name: "Admin Module",
    icon: "bi-buildings",
    preview: "Organisation control",
    summary:
      "The company admin sets up managers, assigns capacity and checks every document inside the company.",
    points: [
      "Company-wide dashboard and metrics",
      "Create managers and assign limits",
      "User photo explorer and backups",
      "Permissions, settings and guardrails",
    ],
  },
];

const flowSteps = [
  {
    title: "Company admin",
    text: "Sets up the company workspace, creates managers and gives each manager a user limit.",
  },
  {
    title: "Manager tier",
    text: "Creates accounts for field staff and reviews the documents those users upload.",
  },
  {
    title: "Mobile user",
    text: "Scans paper documents into folders and uploads them from the Flutter app.",
  },
  {
    title: "Secure cloud",
    text: "Stores each company's files separately so one company can never see another company's data.",
  },
];

const stack = [
  { icon: "bi-phone", title: "Flutter mobile app", text: "One codebase for Android capture." },
  { icon: "bi-window-stack", title: "Laravel Filament", text: "Role-based admin and manager portal." },
  { icon: "bi-database", title: "MySQL", text: "Reliable records for users, folders and files." },
  { icon: "bi-braces", title: "Laravel REST API", text: "The API used by the mobile application." },
  { icon: "bi-key", title: "Laravel Sanctum", text: "Secure token login for app requests." },
  { icon: "bi-cloud", title: "Storage drivers", text: "Safe storage for uploaded images and PDFs." },
];

function FeatureCard({ icon, title, text, tag }) {
  return (
    <div className="feature-card">
      <div className="feature-card__icon">
        <i className={`bi ${icon}`} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      {tag && <span className="feature-card__tag">{tag}</span>}
    </div>
  );
}

function ModuleCard({ module }) {
  return (
    <Link
      to={`/modules/${module.slug}`}
      className="module-card"
      style={{ color: "inherit" }}
      aria-label={`Open the ${module.name} page`}
    >
      <div className="module-card__top">
        <div className="module-card__icon">
          <i className={`bi ${module.icon}`} aria-hidden="true" />
        </div>
        <span className="module-card__tier">{module.tier}</span>
      </div>
      <h3>{module.name}</h3>
      <p>{module.summary}</p>
      <ul className="module-card__list">
        {module.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="module-card__foot">
        <span className="link-arrow">
          Explore module
          <i className="bi bi-arrow-right" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container-vault hero__inner">
          <div>
            <div className="hero__badge">
              <b>ScanVault</b>
            </div>
            <h1>
              Scan, organise and control <span className="accent">every document</span>
            </h1>
            <p className="hero__lead">
              ScanVault gives field teams a simple mobile scanner and gives managers and admins one
              clear web workspace. Every scan lands in the right folder, with the right access.
            </p>
            <div className="btn-row">
              <Button to="/features" icon="bi-compass">
                Explore ScanVault
              </Button>
              <Button to="/gallery" variant="ghost" icon="bi-images">
                View gallery
              </Button>
            </div>
          </div>

          <div className="hero-visual hero__visual">
            <div className="hero-visual__phone">
              <div className="phone-shot phone-shot--video">
                <video
                  src="/assets/videos/scanvault.mp4"
                  poster="/assets/images/mobile-app/mobile-folder-list.jpeg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="ScanVault mobile app demo walkthrough"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container-vault">
          <Reveal className="stat-band">
            <StatCounter value={380} suffix="K+" label="Operational images managed" />
            <StatCounter value={99.9} decimals={1} suffix="%" label="Guaranteed system uptime" />
            <StatCounter value={3} suffix=" tier" label="Granular user access layout" />
            <StatCounter value={100} suffix="%" label="Multi-tenant isolation" />
          </Reveal>
          <p className="text-muted-vault mt-32" style={{ fontSize: "0.78rem", marginBottom: 0 }}>
            These figures come from the ScanVault product brief. This showcase website does not
            process live documents.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="What is ScanVault"
                title="One place to capture, organise and control documents."
                text="ScanVault combines a mobile scanner with a web portal. Field teams capture documents in folders, while managers and admins keep control of who can see what."
              />
              <p>
                Paper documents often end up on personal phones with names like IMG_2041. Later,
                nobody knows which project the file belongs to or who uploaded it. ScanVault fixes
                that by giving every file a folder, an owner and a clear access level.
              </p>
              <ul className="check-list">
                <li>Scan with a phone and upload straight into a folder.</li>
                <li>Review team documents from the manager and admin portals.</li>
                <li>Keep every company's data separate with role-based access.</li>
              </ul>
              <Button to="/about" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                Read the project story
              </Button>
            </Reveal>

            <Reveal variant="right" delay={120}>
              <div className="mockup-frame">
                <figure className="shot shot--dark" style={{ margin: 0 }}>
                  <img
                    src="/assets/images/admin-module/admin-user-photos.jpeg"
                    alt="ScanVault admin portal showing user cards and their photo totals"
                  />
                </figure>
              </div>
              <p className="text-muted-vault" style={{ fontSize: "0.76rem", margin: "12px 0 0" }}>
                A real capture from the Filament portal. More real screens are in the{" "}
                <Link to="/gallery">gallery</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Core capabilities"
              title="Everything a document workflow needs, in one place"
              text="Six capabilities that take a document from the phone camera to a safe, searchable folder."
              center
            />
          </Reveal>

          <div className="grid-3">
            {homepageFeatures.map((feature, index) => (
              <Reveal key={feature.id} delay={index * 70}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/features" variant="outline" iconRight="bi-arrow-right">
              View all features
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Three role workspaces"
              title="One vault, three very different views"
              text="Each role has its own pages and permissions. Open a module to see exactly what that person can do."
              center
            />
          </Reveal>

          <div className="grid-3">
            {modules.map((module, index) => (
              <Reveal key={module.slug} delay={index * 90}>
                <ModuleCard module={module} />
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/modules" variant="outline" iconRight="bi-arrow-right">
              Compare all modules
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Operation flow"
                title="How the modules work together"
                text="One simple path connects the admin, the manager, the mobile user and the secure store."
              />
              <p>
                Every account inherits its scope from the role above it. An admin creates managers,
                a manager creates field users, and every upload lands in a folder that already
                belongs to a company.
              </p>
              <Button to="/modules/admin" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                See the admin controls
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="workflow">
                {flowSteps.map((step, index) => (
                  <div className="workflow-step" key={step.title}>
                    <span className="workflow-step__index">0{index + 1}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal variant="left" className="split-visual">
              <div className="phone-shot phone-shot--center">
                <img
                  src="/assets/images/mobile-app/mobile-folder-list.jpeg"
                  alt="ScanVault mobile app folder list with image, video and PDF counts"
                />
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", marginTop: "16px" }}>
                Real app screenshot · folder navigator
              </p>
            </Reveal>

            <Reveal delay={100}>
              <SectionTitle
                eyebrow="Mobile application"
                title="The scanner your field team already knows how to use"
                text="Open the app, pick a folder, capture or upload, and confirm the sync. The Flutter app keeps the flow short enough to use on site."
              />
              <div className="grid-2" style={{ gap: "18px" }}>
                <div className="panel panel--flat">
                  <i className="bi bi-camera" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Capture</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Scan paper documents into a preset folder.
                  </p>
                </div>
                <div className="panel panel--flat">
                  <i className="bi bi-folder-symlink" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Organise</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Use nested folders with clear file counts.
                  </p>
                </div>
                <div className="panel panel--flat">
                  <i className="bi bi-search" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Find</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Search folders and documents in seconds.
                  </p>
                </div>
                <div className="panel panel--flat">
                  <i className="bi bi-cloud-check" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Sync</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Confirm the upload to the central vault.
                  </p>
                </div>
              </div>
              <Button to="/features/mobile-app" iconRight="bi-arrow-right" className="mt-32">
                Explore the mobile app
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Technology"
              title="A simple stack, chosen for reliability"
              text="The live ScanVault platform uses proven Laravel and Flutter tools. This showcase website is a separate React build."
              center
            />
          </Reveal>

          <div className="tech-grid">
            {stack.map((item, index) => (
              <Reveal key={item.title} className="tech-item" delay={index * 60}>
                <i className={`bi ${item.icon}`} aria-hidden="true" />
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/about#technology" variant="ghost" iconRight="bi-arrow-right">
              Why each technology was chosen
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              eyebrow="Start exploring"
              title="Walk through the whole ScanVault ecosystem"
              text="Every link below opens a complete page. Review the features, open each role module, then check the gallery for real screenshots."
              actions={[
                { to: "/modules", label: "View modules", icon: "bi-layers" },
                { to: "/contact", label: "Contact our team", variant: "ghost", icon: "bi-chat-dots" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
