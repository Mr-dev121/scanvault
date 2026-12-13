import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

/* ------------------------------------------------------------------
   MODULES PAGE
   The module cards and comparison table are kept in this file.
------------------------------------------------------------------- */

const modules = [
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

const comparison = [
  {
    role: "User",
    access: "Phone app only",
    creates: "Nothing — manager adds them",
    sees: "Own folders & files",
    boundary: "No admin screens",
  },
  {
    role: "Manager",
    access: "Online, as manager",
    creates: "Team accounts (up to limit)",
    sees: "Own team's files",
    boundary: "Can't open other teams",
  },
  {
    role: "Admin",
    access: "Online, as admin",
    creates: "Managers & users",
    sees: "Whole company",
    boundary: "Can't enter other companies",
  },
];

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

export default function Modules() {
  return (
    <>
      <PageHero
        eyebrow="Modules"
        title="3 roles, one connected system"
        text="Everyone gets the right amount of control: the admin sets up, the manager runs the team, and the user scans on the phone."
        breadcrumb={[{ label: "Modules" }]}
        note="Tap any card for the full page with real screenshots."
      />

      <section className="section">
        <div className="container-vault">
          <div className="grid-3">
            {modules.map((module, index) => (
              <Reveal key={module.slug} delay={index * 90}>
                <ModuleCard module={module} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Side by side"
              title="Same system, different powers"
              text="More responsibility = more control. Limits, visibility and who-can-create all step up together."
            />
          </Reveal>

          <Reveal>
            <div className="table-wrap">
              <table className="table-vault">
                <thead>
                  <tr>
                    <th scope="col">Role</th>
                    <th scope="col">Works in</th>
                    <th scope="col">Can create</th>
                    <th scope="col">Can see</th>
                    <th scope="col">Hard limit</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.role}>
                      <th
                        scope="row"
                        style={{
                          textTransform: "none",
                          letterSpacing: 0,
                          background: "transparent",
                          fontSize: "0.9rem",
                          color: "var(--ink)",
                        }}
                      >
                        {row.role}
                      </th>
                      <td>{row.access}</td>
                      <td>{row.creates}</td>
                      <td>{row.sees}</td>
                      <td>{row.boundary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="How they connect"
                title="One system, safe boundaries"
                text="All three roles use the same safe system. It checks every request and only shows each person their own files."
              />
              <ul className="check-list">
                <li><strong>Admin adds a manager</strong> and sets how many users they can have.</li>
                <li><strong>Manager adds team users</strong> — the system stops them at the limit.</li>
                <li><strong>User uploads a scan</strong> — it is saved with its owner and folder.</li>
                <li><strong>Manager and admin see the same files</strong> — each only their own, always.</li>
              </ul>
              <Button to="/modules/admin" iconRight="bi-arrow-right" className="mt-32">
                See the admin module
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="panel panel--navy">
                <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Under the hood
                </h3>
                <div className="workflow">
                  {[
                    { label: "One safe door for everyone", text: "The app and dashboards enter through the same checked gateway." },
                    { label: "One database for all data", text: "Users, folders, documents and limits — all in one organised place." },
                    { label: "Safe file storage", text: "Your photos and PDFs, kept private." },
                    { label: "Safe sign-in checks", text: "Every request is checked before anything is shown." },
                  ].map((item, index) => (
                    <div className="workflow-step" key={item.label}>
                      <span className="workflow-step__index">0{index + 1}</span>
                      <div>
                        <h4>{item.label}</h4>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Not sure where to begin?"
              text="Start with the phone app (user), then follow your files up to manager and admin — it's a satisfying little journey."
              actions={[
                { to: "/modules/user", label: "Start with the user module", icon: "bi-phone" },
                { to: "/about", label: "Read our story", variant: "ghost", icon: "bi-journal-text" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
