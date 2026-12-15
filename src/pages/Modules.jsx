import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

/* ------------------------------------------------------------------
   MODULES PAGE — professional structure, top to bottom:
     1. The three role cards   — who does what, at a glance
     2. Side-by-side table     — powers and hard limits compared
     3. How it works           — the chain, step by step
     4. CTA                    — start with the user module
------------------------------------------------------------------- */

/* The connected chain, step by step. */
const flowSteps = [
  {
    title: "Admin sets up the company",
    text: "First, the company admin creates the workspace and adds manager accounts. For each manager, the admin also sets a maximum number of users — so team size is always decided by the company, not by chance.",
  },
  {
    title: "Manager adds the team",
    text: "Next, each manager creates login accounts for their own field staff. Every new account uses one slot of the manager's limit, and when the slots are finished, the system simply stops new accounts until the admin raises the limit.",
  },
  {
    title: "User scans on the phone",
    text: "Team members then scan bills, forms and handovers with the phone camera, put each file in the right folder, and upload it. No computer is needed at the site — the phone app does everything.",
  },
  {
    title: "Files reach the secure vault",
    text: "Every uploaded file is saved in safe, private storage. It always stays linked to its owner, its folder, its team and its company, so files never mix between companies.",
  },
  {
    title: "Manager & admin review",
    text: "Finally, managers check their team's uploads and admins can audit the whole company. Each person sees only what they are allowed to see — managers see their team, admins see their company, and nobody sees any other company.",
  },
];

const modules = [
  {
    slug: "user",
    tier: "Level 3",
    name: "User Module",
    icon: "bi-phone",
    preview: "Phone app workspace",
    summary:
      "The everyday phone workspace for field staff. Users can capture bills and forms, organise documents into clear folders, upload files securely and find their own material quickly without access to another team or company's records.",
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
      "The online control room for team leads. Managers can add their own users within the admin-assigned limit, follow team activity and review, download or manage documents uploaded by that team while remaining isolated from unrelated teams.",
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
      "The central administration workspace for company leadership. Admins can create managers, set user limits, monitor organisation-wide totals and audit documents across the company while maintaining complete separation between organisations.",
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
        text="ScanVault gives everyone exactly the right amount of control. The admin sets up the company, each manager runs their own team, and every user scans from their phone — all connected, all safely separated. Tap any card below for the full page, with real screenshots and step-by-step guidance."
        breadcrumb={[{ label: "Modules" }]}
      />

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="The three modules"
              title="One team, three simple roles"
              text="Start at the top with the admin who governs the company, or at the phone where the work actually happens — every page shows what that role can do and how to use it, step by step."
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
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Side by side"
              title="Same system, different powers"
              text="Greater responsibility means greater control — who can create accounts, what each role can see, and where the hard boundary sits. This table puts all three roles side by side."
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

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="How they connect"
                title="How ScanVault works, step by step"
                text="All three roles use the same safe system. Nobody signs up alone — each person is added by the one above them, so every upload always belongs to the right company, team and folder."
                tone="dark"
              />
              <ul className="check-list">
                <li><strong>Admin adds a manager</strong> and sets how many users they can have.</li>
                <li><strong>Manager adds team users</strong> — the system stops them at the limit.</li>
                <li><strong>User uploads a scan</strong> — it is saved with its owner and folder.</li>
                <li><strong>Manager and admin review the same files</strong> — each only their own, always.</li>
              </ul>
              <Button to="/modules/admin" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                See the admin module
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

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Not sure where to begin?"
              text="Start with the phone app where every document begins, then follow your files up through the manager's review to the admin's company view — each module page walks you through it step by step."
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
