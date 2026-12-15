import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";
import "./About.css";

/* ------------------------------------------------------------------
   ABOUT PAGE — professional structure, top to bottom:
     1. Our story        — the company behind ScanVault
     2. Our product      — what ScanVault is, with a real screen
     3. How it works     — step by step, from sign-up to review
     4. Who does what    — the three roles and their boundaries
     5. Technology       — the proven stack underneath
     6. Talk to us       — contact details and next steps
   Company facts: https://techstrota.com/about
   ------------------------------------------------------------------- */

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.techstrota.scanvault.business";

/* How ScanVault works, end to end — one step at a time. */
const flowSteps = [
  {
    title: "Admin sets up the company",
    text: "First, the company admin creates the workspace and adds manager accounts. For each manager, the admin also decides the maximum number of users — so team size is always planned, never accidental.",
  },
  {
    title: "Manager builds the team",
    text: "Next, each manager creates accounts for their own field staff. Every account uses one slot of the manager's limit, and when the slots are finished, new accounts pause automatically until the admin raises the limit.",
  },
  {
    title: "User scans on the phone",
    text: "Team members scan bills, signed forms and handover documents with the Android app. They review the image, choose the correct folder and upload it from the phone, so office work is not required to transfer a document securely from the field.",
  },
  {
    title: "Everything stays safe & separate",
    text: "Every upload goes into a secure vault where each company's documents are completely isolated from every other company. A file always stays linked to its owner, folder, team and company.",
  },
  {
    title: "Manager & admin review",
    text: "Finally, managers check their team's uploads and admins can audit the whole company. Each person sees only what they should see — so work stays fast in the field and fully controlled in the office.",
  },
];

/* The three access levels, in order. */
const roles = [
  {
    tier: "Tier 01 · Company scope",
    title: "Company Admin",
    icon: "bi-buildings",
    to: "/modules/admin",
    points: [
      "Creates managers and sets user limits",
      "Can view and download every document in the company",
      "Sees organisation-wide users, photos and storage totals",
      "Can never access another company's files",
    ],
  },
  {
    tier: "Tier 02 · Team scope",
    title: "Manager",
    icon: "bi-people",
    to: "/modules/manager",
    points: [
      "Creates and manages accounts for their own team",
      "Reviews and downloads documents uploaded by their team",
      "Sees totals for their team only — users, photos and storage",
      "Works strictly inside the admin-set user limit",
    ],
  },
  {
    tier: "Tier 03 · Phone only",
    title: "App User",
    icon: "bi-phone",
    to: "/modules/user",
    points: [
      "Signs in to the Android app with secure token login",
      "Scans, uploads and organises documents into folders",
      "Searches and manages only their own files",
      "Has no access to any admin or manager screens",
    ],
  },
];

/* Technology behind ScanVault, in one scannable row. */
const stack = [
  { tech: "Flutter", label: "Android app" },
  { tech: "Laravel + Filament", label: "Web dashboards" },
  { tech: "MySQL", label: "Secure database" },
  { tech: "Laravel Sanctum", label: "Token sign-in" },
  { tech: "React + Vite", label: "This website" },
];

export default function About() {
  return (
    <>
      <PageHero
        className="page-hero--about"
        eyebrow="About · ScanVault by TechStrota"
        title="A smarter way to manage every document."
        text="ScanVault connects mobile document capture with secure team review, giving organisations a clear, organised and controlled way to replace scattered paperwork."
        breadcrumb={[{ label: "About" }]}
      />

      {/* ---------- 1 · Our story ---------- */}
      <section className="section section--surface about-story">
        <div className="container-vault">
          <div className="split split--start">
            <Reveal>
              <SectionTitle
                eyebrow="Our story"
                title="Built by TechStrota"
                text="TechStrota is a software development company founded in August 2023 in Vadodara, India — building web platforms, SaaS products and mobile apps for startups and growing businesses."
              />
              <p>
                Our belief is simple: technology should solve real problems. Thoughtful
                design, transparent collaboration and a user-first approach sit behind
                everything we ship — from business websites to complete SaaS platforms.
              </p>
              <p>
                ScanVault, our flagship product, began with a familiar frustration:
                important documents trapped as unnamed photos on personal phones, scattered
                across galleries and chat threads. We built a system where every scan has a
                folder, an owner and clear access rules — so no document is ever lost, and
                no one sees more than they should.
              </p>

              <dl className="about-details">
                <div>
                  <dt>Founded</dt>
                  <dd>August 2023</dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>Vadodara, Gujarat, India</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:info@techstrota.com">info@techstrota.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Website</dt>
                  <dd>
                    <a href="https://techstrota.com" target="_blank" rel="noopener noreferrer">
                      techstrota.com
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="btn-row mt-32">
                <Button
                  href="https://techstrota.com/about"
                  variant="outline"
                  iconRight="bi-arrow-right"
                >
                  Visit TechStrota
                </Button>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="panel panel--navy about-purpose">
                <div className="about-mv">
                  <div className="about-mv__label">
                    <i className="bi bi-bullseye" aria-hidden="true" /> Our Mission
                  </div>
                  <div className="quote-block">
                    “To bridge ideas and technology through innovative, ethical, and
                    user-centric solutions.”
                  </div>
                </div>
                <div className="about-mv">
                  <div className="about-mv__label">
                    <i className="bi bi-eye" aria-hidden="true" /> Our Vision
                  </div>
                  <p style={{ margin: 0 }}>
                    “To become a global leader in providing smart, impactful, and sustainable
                    tech services.”
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 2 · Our product ---------- */}
      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Our product"
                title="What is ScanVault?"
                text="A mobile app for capturing documents, with web dashboards to control them — structured, secure and easy to manage."
              />
              <p>
                Field teams frequently photograph bills, signed forms and handover documents
                with personal phones. Without a structured system, these files remain in
                galleries or chat threads, often losing context and becoming difficult to
                find or recover when a person leaves the team.
              </p>
              <p>
                ScanVault replaces that disconnected process with a clear document journey.
                Each scan is linked to its company, team, user and destination folder before
                it reaches secure central storage. Managers and admins can then review it
                according to the access rules of their role, while every document retains
                a consistent owner and history.
              </p>
              <ul className="check-list">
                <li>Capture and upload documents with the Android app.</li>
                <li>Organise files into folders and sub-folders, then find them with search.</li>
                <li>Control users, limits and access from web dashboards.</li>
                <li>Keep every company's documents completely isolated.</li>
              </ul>
              <div className="btn-row mt-32">
                <Button href={PLAY_STORE_URL} icon="bi-google-play">
                  Get it on Google Play
                </Button>
                <Button
                  href="https://techstrota.cloud"
                  variant="outline"
                  iconRight="bi-arrow-right"
                >
                  Live system
                </Button>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <figure className="about-shot">
                <img
                  src={publicAsset("/uploads/admin-user-photos.jpeg")}
                  alt="ScanVault admin dashboard showing team users and their uploaded document photos"
                />
              </figure>
              <p
                className="text-muted-vault"
                style={{ fontSize: "0.8rem", margin: "12px 0 0" }}
              >
                A real ScanVault dashboard screen.{" "}
                <Link to="/gallery">Browse the gallery</Link> to see the manager panel and
                the mobile app.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- 3 · How it works, step by step ---------- */}
      <section className="section section--navy">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="How it works"
                title="How ScanVault works, step by step"
                text="Nobody signs up alone — each person is added by the one above them, so every upload always belongs to the right company, team and folder."
                tone="dark"
              />
              <p>
                When an admin-set user limit is reached, new accounts are blocked
                automatically with a clear message — capacity stays under control at every
                level, with no surprises.
              </p>
              <Button to="/modules" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                Meet the three modules
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="workflow">
                {flowSteps.map((step, index) => (
                  <div className="workflow-step" key={step.title}>
                    <span className="workflow-step__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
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

      {/* ---------- 4 · Who does what ---------- */}
      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Who uses ScanVault"
              title="Three roles, one secure vault"
              text="Each person sees only the files they are allowed to see — never another company's. Open a module page to see exactly how each role works, step by step."
              center
            />
          </Reveal>

          <div className="grid-3">
            {roles.map((role, index) => (
              <Reveal key={role.title} delay={index * 80}>
                <div className="panel about-card">
                  <div className="about-card__head">
                    <span className="about-card__icon">
                      <i className={`bi ${role.icon}`} aria-hidden="true" />
                    </span>
                    <span className="about-tier">{role.tier}</span>
                  </div>
                  <h3>{role.title}</h3>
                  <ul className="check-list" style={{ marginTop: "12px" }}>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Link to={role.to} className="about-card__link">
                    Explore the {role.title} module
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="text-muted-vault center" style={{ maxWidth: "720px", margin: "28px auto 0" }}>
              <strong style={{ color: "var(--ink)" }}>In simple words:</strong> the admin
              controls the whole company, the manager controls only their own team, and
              the user sees only their own files. Nobody can see another company&apos;s
              documents — ever.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- 5 · Technology ---------- */}
      <section className="section section--surface" id="technology">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Technology"
              title="Built on proven technology"
              text="One secure system behind the app and both dashboards — robust, proven platforms with strict company-level separation throughout."
            />
          </Reveal>

          <Reveal delay={60}>
            <p style={{ maxWidth: "720px", marginTop: 0 }}>
              You do not need to understand technology to use ScanVault. This technology
              list is only for people who want to know what runs underneath the app and
              the dashboards. In short: one secure system, built on proven tools, keeps
              every company&apos;s documents safe and separate.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="about-stack about-stack--cards">
              {stack.map((item, index) => (
                <div className="about-stack__card" key={item.tech}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.tech}</strong>
                  <small>{item.label}</small>
                </div>
              ))}
            </div>
            <p style={{ marginTop: "20px", marginBottom: 0 }}>
              The live system runs at{" "}
              <a href="https://techstrota.cloud" target="_blank" rel="noopener noreferrer">
                techstrota.cloud
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- 6 · Talk to us ---------- */}
      <section className="section section--navy about-contact">
        <div className="container-vault">
          <div className="split about-contact__grid">
            <Reveal>
              <SectionTitle
                eyebrow="Get in touch"
                title="Talk to us"
                text="Questions about ScanVault, a module, or building your own product with TechStrota? Write to us — we usually reply the same day."
                tone="dark"
              />
              <div className="about-contact__actions">
                <Button to="/contact" variant="primary" icon="bi-envelope" className="about-contact__primary">
                  Contact us
                </Button>
                <Button
                  href="https://techstrota.com/about"
                  variant="ghost"
                  icon="bi-globe2"
                  className="about-contact__secondary"
                >
                  Visit TechStrota
                </Button>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="about-contact__label">Contact details</div>
              <div className="about-contact__details">
                <div className="about-contact__detail">
                  <i className="bi bi-geo-alt" aria-hidden="true" />
                  <div>
                    <span>Office</span>
                    <p>
                    503, Sterling Centre, R C Dutt Road, Alkapuri, Vadodara, Gujarat – 390007
                    </p>
                  </div>
                </div>
                <div className="about-contact__detail">
                  <i className="bi bi-envelope" aria-hidden="true" />
                  <div>
                    <span>Email</span>
                    <a href="mailto:info@techstrota.com">info@techstrota.com</a>
                  </div>
                </div>
                <div className="about-contact__detail">
                  <i className="bi bi-telephone" aria-hidden="true" />
                  <div>
                    <span>Phone</span>
                    <a href="tel:+918128840055">+91 81288 40055</a>
                  </div>
                </div>
                <div className="about-contact__detail">
                  <i className="bi bi-cloud-check" aria-hidden="true" />
                  <div>
                    <span>ScanVault live</span>
                    <a href="https://techstrota.cloud" target="_blank" rel="noopener noreferrer">techstrota.cloud</a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="See ScanVault in action"
              text="Explore the features, meet each role step by step and browse real product screens."
              actions={[
                { to: "/features", label: "See features", icon: "bi-grid" },
                { to: "/gallery", label: "View gallery", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
