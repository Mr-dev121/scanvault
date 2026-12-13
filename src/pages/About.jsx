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

const inScope = [
  "Phone app: scan, folders, search and upload.",
  "Online dashboards for admins and managers.",
  "Safe access: users, managers and admins each see only their work.",
  "User limits and usage reports for every manager.",
  "This website, with guides and presentation files.",
  "Android app live on Google Play.",
];

const outOfScope = [
  "No automatic text reading (OCR) from scanned pages yet.",
  "No payments or subscriptions inside ScanVault.",
  "No desktop app — phone and web only.",
  "No offline mode yet.",
];

const stackRows = [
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

const references = [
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

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Why we built it"
        title="Paper documents, in one safe place"
        text="ScanVault pairs a phone scanner with an online dashboard — simple folders, clear access, and everything backed up in the cloud. Here's why it exists and how it's built."
        breadcrumb={[{ label: "About" }]}
        note="Made and run by Techstrota."
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="The problem"
                title="Photos on phones are not a system"
                text="Site teams snap photos of documents on personal phones. The photo exists — but there's no order, and no control."
              />
              <p>
                One bill sits in someone's gallery. A signed form hides in a chat thread. The
                office copy lives in a shared drive nobody updates. When a client asks for proof,
                someone hunts through three phones. And when a team member leaves, their files
                leave with them.
              </p>
              <p>
                ScanVault replaces all that with one tidy vault: folders that match how your team
                works, storage that survives phone changes, and clear rules for who can see what.
              </p>
              <div className="quote-block">
                “Scan from your phone. Control everything from the dashboard.”
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="panel panel--navy">
                <h3>Project at a glance</h3>
                <div className="stat-band" style={{ background: "rgba(148,178,214,.14)", border: 0 }}>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">380K+</div>
                    <div className="stat-band__label">Files managed</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">99.9%</div>
                    <div className="stat-band__label">Uptime target</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">3</div>
                    <div className="stat-band__label">Access levels</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">100%</div>
                    <div className="stat-band__label">Company privacy goal</div>
                  </div>
                </div>
                <p style={{ fontSize: "0.82rem", margin: "18px 0 0" }}>
                  Numbers from the ScanVault product plan — they describe the live system, not
                  traffic on this website.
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
                <span className="eyebrow">The problem</span>
                <h3>Messy scans cause 3 real risks</h3>
                <ul className="check-list" style={{ marginTop: "16px" }}>
                  <li>
                    <strong>Files get lost.</strong> Documents live on single phones and vanish
                    when a device breaks or someone leaves.
                  </li>
                  <li>
                    <strong>Anyone can see them.</strong> One shared gallery link hands your
                    whole folder to whoever taps it.
                  </li>
                  <li>
                    <strong>No one knows the totals.</strong> Nobody can say how many documents
                    a team scanned — or which folders are active.
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="panel">
                <span className="eyebrow">The fix</span>
                <h3>One tidy vault, clear roles</h3>
                <ul className="check-list" style={{ marginTop: "16px" }}>
                  <li>
                    <strong>Scan into place.</strong> Every document is saved to a folder
                    before it uploads — nothing floats around.
                  </li>
                  <li>
                    <strong>Clear boundaries.</strong> Admins, managers and users each see
                    only their own work.
                  </li>
                  <li>
                    <strong>Know your numbers.</strong> Dashboards show users, photos and
                    storage use for every manager.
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
              eyebrow="Our 3 goals"
              title="What ScanVault set out to do"
              text="Capture easily. Organise neatly. Protect everyone's files."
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
              eyebrow="Scope"
              title="What's in — and what's not (yet)"
              text="No surprises: everything on the left is built and working. Everything on the right is future work."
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
                    Honest list — we don't promise anything above that isn't built yet.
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
              eyebrow="How it's built"
              title="Simple tools, each with a job"
              text="The live ScanVault system and this showcase website are two separate builds — here's both, clearly labelled."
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
                eyebrow="How this site works"
                title="One design, everywhere"
                text="Every page shares the same header, footer, buttons and content — so one small change updates the whole site at once."
              />
              <ul className="check-list">
                <li>All pages connected by one simple router in <code>src/App.jsx</code>.</li>
                <li>Features, modules, gallery and FAQ text in one place: <code>src/data</code>.</li>
                <li>Shared building blocks in <code>src/components</code>.</li>
                <li>One dark theme for the whole site in <code>src/styles</code>.</li>
              </ul>
            </Reveal>
            <Reveal variant="right" delay={90}>
              <div className="panel panel--navy">
                <h3>You can</h3>
                <ul className="check-list">
                  <li>Meet every role and see how they connect.</li>
                  <li>Try sample documents and browse real photos.</li>
                  <li>Play with the user-limit demo.</li>
                  <li>Read the full project guides.</li>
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
              eyebrow="Sources"
              title="Where the info comes from"
              text="The live system link comes from the project file. The rest are the official guides for the tools we used."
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
            Full source list lives in <code>docs/reference-sources.md</code>.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Now see it in the product"
              text="Features and module pages turn this story into real screens — tap through and see for yourself."
              actions={[
                { to: "/features", label: "See features", icon: "bi-grid" },
                { to: "/modules", label: "Meet the modules", variant: "ghost", icon: "bi-layers" },
              ]}
            />
          </Reveal>
          <div className="center mt-44">
            <Button to="/contact" variant="outline" icon="bi-envelope">
              Ask us anything
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
