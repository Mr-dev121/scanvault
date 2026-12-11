import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";

// Each objective is one clear message we want a visitor to remember.
// We keep this data here in About.jsx so the whole About page lives in one file
// (there is no separate aboutMessage.jsx).
const objectives = [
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

const inScope = [
  "Flutter mobile capture, folder navigation and upload confirmation.",
  "Laravel Filament portal with admin and manager dashboards.",
  "Role-based access control with company-level isolation.",
  "Capacity guardrails and per-manager usage reporting.",
  "This React showcase website with documentation and presentation assets.",
  "Android app published and available on Google Play.",
];

const outOfScope = [
  "OCR text extraction from scanned pages.",
  "Real payment, billing or subscription handling.",
  "Production email delivery from this website's contact form.",
  "Native desktop or offline-first synchronisation.",
];

const stackRows = [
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

const references = [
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

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About the project"
        title="A document vault for teams that still work on paper"
        text="ScanVault is a hybrid solution combining a mobile application and a web dashboard for structured, secure and scalable image management. This page explains why it exists and how it is built."
        breadcrumb={[{ label: "About" }]}
        note="ScanVault is developed and operated by Techstrota."
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Project background"
                title="Captured documents were leaving no usable record"
                text="Site teams, field staff and office coordinators often photograph documents on personal phones. The image exists, but the structure does not."
              />
              <p>
                A scanned invoice might sit in one person's gallery, a signed handover in another
                person's chat thread, and the office copy in a shared drive nobody updates. When a
                client asks for proof, someone has to search three devices. When a staff member leaves,
                their folder leaves with them.
              </p>
              <p>
                ScanVault was designed to move that capture into a controlled structure: a folder
                hierarchy that mirrors the organisation, a central store that survives device changes,
                and role boundaries that decide who may see which document.
              </p>
              <div className="quote-block">
                “Structured, secure and scalable image management — with the mobile app for capture and
                the dashboard for control.”
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="panel panel--navy">
                <h3>Project at a glance</h3>
                <div className="stat-band" style={{ background: "rgba(148,178,214,.14)", border: 0 }}>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">380K+</div>
                    <div className="stat-band__label">Images managed on the platform</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">99.9%</div>
                    <div className="stat-band__label">Target uptime</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">3</div>
                    <div className="stat-band__label">Access tiers</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">100%</div>
                    <div className="stat-band__label">Tenant isolation target</div>
                  </div>
                </div>
                <p style={{ fontSize: "0.82rem", margin: "18px 0 0" }}>
                  Figures come from the ScanVault product brief. They describe the live platform, not
                  traffic measured by this website.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="grid-2">
            <Reveal>
              <div className="panel">
                <span className="eyebrow">Problem statement</span>
                <h3>Unstructured capture creates three real risks</h3>
                <ul className="check-list" style={{ marginTop: "16px" }}>
                  <li>
                    <strong>No central record.</strong> Documents live on individual devices and
                    disappear when a device or employee leaves.
                  </li>
                  <li>
                    <strong>No access boundary.</strong> A shared gallery link gives a whole folder to
                    anyone who receives it.
                  </li>
                  <li>
                    <strong>No reporting.</strong> Nobody can state how many documents a team captured,
                    or which folders are being used.
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="panel">
                <span className="eyebrow">Proposed solution</span>
                <h3>A vault with a hierarchy and a role model</h3>
                <ul className="check-list" style={{ marginTop: "16px" }}>
                  <li>
                    <strong>Capture in context.</strong> The app saves every document into a chosen
                    folder before it uploads.
                  </li>
                  <li>
                    <strong>Own the boundary.</strong> Admins, managers and users each receive a scoped
                    view of the same data.
                  </li>
                  <li>
                    <strong>Measure the workspace.</strong> Dashboards report users, photos and capacity
                    usage per manager.
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Project objectives"
              title="What the project set out to achieve"
              text="Three clear messages guided the design of ScanVault: capture, organise and protect."
              center
            />
          </Reveal>

          {/* Bootstrap grid: three responsive columns that stack on small screens. */}
          <div className="row g-4">
            {objectives.map((objective, index) => (
              <div className="col-12 col-md-4" key={objective.title}>
                <Reveal delay={index * 60} className="h-100">
                  <div className="panel h-100">
                    {/* Big number 01, 02, 03 so the three messages are easy to follow. */}
                    <div className="workflow-step__index" style={{ marginBottom: "14px" }}>
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* The headline is the message we want a visitor to read first. */}
                    <h3 style={{ margin: "0 0 10px", fontSize: "1.15rem", lineHeight: 1.3 }}>
                      {objective.title}
                    </h3>

                    {/* A short, friendly explanation under each headline. */}
                    <p style={{ margin: 0, color: "var(--text)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                      {objective.text}
                    </p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Project scope"
              title="What is included, and what is honestly not"
              text="A clear scope protects the project during evaluation: everything listed on the left is part of the build, everything on the right is future work."
            />
          </Reveal>

          {/* Bootstrap grid: two columns on medium and larger screens. */}
          <div className="row g-4">
            <div className="col-12 col-md-6">
              <Reveal className="h-100">
                <div className="panel h-100">
                  <h3 style={{ color: "var(--teal)" }}>
                    <i className="bi bi-check2-circle" aria-hidden="true" /> In scope
                  </h3>
                  <ul className="check-list list-unstyled">
                    {inScope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
            <div className="col-12 col-md-6">
              <Reveal delay={80} className="h-100">
                <div className="panel h-100">
                  <h3 style={{ color: "var(--muted)" }}>
                    <i className="bi bi-circle" aria-hidden="true" /> Out of scope
                  </h3>
                  <ul className="check-list list-unstyled">
                    {outOfScope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: 0 }}>
                    These items are intentionally excluded. The website never pretends they exist.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="technology">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Technology stack"
              title="Each layer has a job, and a reason"
              text="The live platform and this showcase website are separate builds. Both are listed so the distinction stays clear."
            />
          </Reveal>

          <Reveal>
            <div className="table-wrap">
              <table className="table-vault">
                <thead>
                  <tr>
                    <th scope="col">Layer</th>
                    <th scope="col">Technology</th>
                    <th scope="col">Why it is used</th>
                  </tr>
                </thead>
                <tbody>
                  {stackRows.map((row) => (
                    <tr key={row.layer}>
                      <th scope="row" style={{ textTransform: "none", letterSpacing: 0, background: "transparent", color: "var(--ink)", fontSize: "0.88rem" }}>
                        {row.layer}
                      </th>
                      <td style={{ fontWeight: 600, color: "var(--ink)" }}>{row.tech}</td>
                      <td>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="How this site is built"
                title="One design system, one source of truth"
                text="Every page shares the same header, footer, buttons, cards and content data. Nothing is copied per section, so a change to the theme reaches the whole site."
              />
              <ul className="check-list">
                <li>React pages mounted by a single router in <code>src/App.jsx</code>.</li>
                <li>Content data for features, modules, gallery and FAQ in <code>src/data</code>.</li>
                <li>Shared components in <code>src/components</code>.</li>
                <li>One dark ScanVault theme in <code>src/styles</code>.</li>
              </ul>
            </Reveal>
            <Reveal variant="right" delay={90}>
              <div className="panel panel--navy">
                <h3>Visitors can</h3>
                <ul className="check-list">
                  <li>Explore every product role and workflow.</li>
                  <li>Filter sample documents and browse the gallery.</li>
                  <li>Simulate capacity limits in the live portal demo.</li>
                  <li>Read the full documentation from the project.</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="References & sources"
              title="Where the technical information comes from"
              text="Only the production portal URL comes from the project reference file. The rest are official technology documentation used to build the platform."
            />
          </Reveal>

          <div className="grid-2">
            {references.map((ref, index) => (
              <Reveal key={ref.href} delay={index * 40}>
                <ul className="ref-list">
                  <li>
                    <a href={ref.href} target="_blank" rel="noopener noreferrer">
                      <span>
                        {ref.label}
                        <span
                          style={{
                            display: "block",
                            fontSize: "0.75rem",
                            color: "var(--muted)",
                            fontWeight: 400,
                          }}
                        >
                          {ref.note}
                        </span>
                      </span>
                      <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="text-muted-vault mt-32" style={{ fontSize: "0.82rem" }}>
            The source URL list is also maintained in <code>docs/reference-sources.md</code> and in the
            original <code>image/text.txt</code> reference file.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Now see how those decisions look in the product"
              text="The features and module pages translate this background into screens, roles and workflows."
              actions={[
                { to: "/features", label: "Explore features", icon: "bi-grid" },
                { to: "/modules", label: "Open modules", variant: "ghost", icon: "bi-layers" },
              ]}
            />
          </Reveal>
          <div className="center mt-44">
            <Button to="/contact" variant="outline" icon="bi-envelope">
              Ask the team a question
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
