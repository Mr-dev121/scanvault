import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const dashboardSections = [
  {
    icon: "bi-speedometer2",
    title: "Used versus remaining capacity",
    text: "A clear summary compares consumed capacity with what is left, so the state of a workspace is visible before any table is read.",
  },
  {
    icon: "bi-table",
    title: "Manager usage list",
    text: "Every manager appears with a maximum limit, used count and remaining count in a searchable table.",
  },
  {
    icon: "bi-person-plus",
    title: "Create users",
    text: "A single form creates a manager or a user, with role, password and max limit validated on the server.",
  },
  {
    icon: "bi-images",
    title: "Photo explorer",
    text: "Per-user cards lead into the folder tree, where uploaded media can be inspected and downloaded.",
  },
  {
    icon: "bi-shield-lock",
    title: "Permissions",
    text: "Delete permissions and backup actions are separated from ordinary browsing to reduce accidental data loss.",
  },
  {
    icon: "bi-diagram-3",
    title: "Tenant assignment",
    text: "Existing accounts can be assigned to a company without recreating the user or losing their uploads.",
  },
];

const activityRows = [
  { event: "Manager created", detail: "exmanager1 · max limit 4", time: "09:30" },
  { event: "User account created", detail: "field.ops · role user", time: "09:12" },
  { event: "Photos uploaded", detail: "3 files · Site A · Foundation", time: "08:55" },
  { event: "Password rejected", detail: "Validation blocked weak password", time: "08:40" },
  { event: "Company assignment", detail: "user assigned to company", time: "Yesterday" },
];

export default function AdminDashboardFeatures() {
  const [limit, setLimit] = useState(4);
  const [created, setCreated] = useState(3);

  const available = Math.max(limit - created, 0);
  const blocked = available === 0;

  const updateLimit = (next) => {
    setLimit(next);
    setCreated((current) => Math.min(current, next));
  };

  return (
    <>
      <PageHero
        eyebrow="Admin dashboard"
        title="A control centre that tells you where capacity went"
        text="The Filament dashboard is the first screen an admin sees after login: usage totals, the manager table and direct actions for creating accounts."
        breadcrumb={[
          { label: "Features", to: "/features" },
          { label: "Admin Dashboard" },
        ]}
        note="Route: /features/admin-dashboard"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Dashboard overview"
                title="A clear summary, no guesswork"
                text="The dashboard answers three questions immediately: how many people are in the workspace, how much storage they use, and whether any manager has run out of allowance."
              />
              <ul className="check-list">
                <li>Total users and managers inside the company boundary.</li>
                <li>Documents uploaded, grouped by manager and by user.</li>
                <li>Storage used versus the assigned allowance.</li>
                <li>Recent activity that affects capacity.</li>
                <li>Direct links to user management and reports.</li>
              </ul>
              <div className="chip-row mt-32">
                <span className="chip chip--demo">
                  <i className="bi bi-eyedropper" aria-hidden="true" /> Sample data below
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-shield-check" aria-hidden="true" /> Role-restricted
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <figure className="shot shot--dark">
                <img
                  src={publicAsset("/uploads/admin-manager-list.jpeg")}
                  alt="Real ScanVault portal screenshot of the manager list and assigned user limits"
                />
              </figure>
              <p className="text-muted-vault" style={{ fontSize: "0.76rem", margin: "12px 0 0" }}>
                Real capture from the Filament portal. More screens are in the{" "}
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
              eyebrow="Key metrics"
              title="What the dashboard is measuring"
              text="Each figure is scoped to the admin's own company. The super admin is the only role with a wider view."
              center
            />
          </Reveal>

          <Reveal className="stat-band">
            <div className="stat-band__item">
              <div className="stat-band__value">24</div>
              <div className="stat-band__label">Total users in the company</div>
            </div>
            <div className="stat-band__item">
              <div className="stat-band__value">06</div>
              <div className="stat-band__label">Managers provisioned</div>
            </div>
            <div className="stat-band__item">
              <div className="stat-band__value">1,284</div>
              <div className="stat-band__label">Documents stored</div>
            </div>
            <div className="stat-band__item">
              <div className="stat-band__value">68%</div>
              <div className="stat-band__label">Storage allowance used</div>
            </div>
          </Reveal>
          <p className="text-muted-vault center" style={{ fontSize: "0.78rem", marginTop: "14px" }}>
            Demonstration figures. The live portal calculates these from real records.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Capacity guardrail"
                title="Try the limit that blocks account creation"
                text="The real portal refuses to create a user once the available limit is zero. This interactive panel reproduces that rule with local state only."
              />
              <p>
                Move the slider to change the maximum allowance, then simulate creating accounts. When
                the allowance is exhausted, the primary action is disabled and the dashboard explains
                why — exactly the behaviour visible in the “limit reached” screenshot.
              </p>
              <div className="demo-note">
                <i className="bi bi-laptop" aria-hidden="true" />
                <p>
                  Front-end demonstration. Nothing is written to a database and no real account is
                  created.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="demo-control">
                <div className="demo-control__row">
                  <label htmlFor="limit-range" style={{ fontSize: "0.82rem", fontWeight: 600, color: "#fff" }}>
                    Maximum user limit
                  </label>
                  <span className="demo-control__value">{limit}</span>
                </div>
                <input
                  id="limit-range"
                  className="form-range"
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={limit}
                  onChange={(event) => updateLimit(Number(event.target.value))}
                />

                <div className="demo-control__row" style={{ marginTop: "18px" }}>
                  <span>Accounts created</span>
                  <span className="demo-control__value">
                    {created} / {limit}
                  </span>
                </div>
                <div className="meter" style={{ background: "rgba(148,178,214,.18)" }}>
                  <span
                    className="meter__fill"
                    style={{
                      width: `${limit === 0 ? 0 : Math.min((created / limit) * 100, 100)}%`,
                    }}
                  />
                </div>

                <div className={`demo-alert ${blocked ? "" : "demo-alert--ok"}`} role="status">
                  <i className={`bi ${blocked ? "bi-exclamation-triangle" : "bi-check-circle"}`} aria-hidden="true" />
                  <span>
                    {blocked
                      ? "Limit reached. Cannot create more users. Contact the super admin to increase the allowance."
                      : `${available} account slot${available === 1 ? "" : "s"} still available in this workspace.`}
                  </span>
                </div>

                <div className="btn-row" style={{ marginTop: "18px" }}>
                  <Button
                    size="sm"
                    icon="bi-person-plus"
                    disabled={blocked}
                    onClick={() => setCreated((current) => Math.min(current + 1, limit))}
                  >
                    Simulate create user
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    icon="bi-arrow-counterclockwise"
                    onClick={() => {
                      setLimit(4);
                      setCreated(0);
                    }}
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Dashboard sections"
              title="Everything reachable from the sidebar"
              text="The Filament sidebar groups admin work into users, photos, folder management and maintenance actions."
              center
            />
          </Reveal>
          <div className="grid-3">
            {dashboardSections.map((item, index) => (
              <Reveal key={item.title} delay={index * 55}>
                <div className="feature-card">
                  <div className="feature-card__icon">
                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Recent activity"
                title="A record of changes, not a live feed of everything"
                text="Activity entries focus on account changes and uploads, because those are the events that affect capacity and audit expectations."
              />
              <p>
                The dashboard also carries a system status area for storage and queue health. On this
                website, status values are illustrative; they are not connected to the production portal.
              </p>
              <Button to="/modules/admin" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                Continue to the admin module
              </Button>
            </Reveal>

            <Reveal delay={90}>
              <div className="panel">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 style={{ fontSize: "1rem", marginBottom: 0 }}>Recent activity</h3>
                  <span className="badge-soft">Sample</span>
                </div>
                <div className="table-wrap">
                  <table className="table-vault mini-table">
                    <thead>
                      <tr>
                        <th scope="col">Event</th>
                        <th scope="col">Detail</th>
                        <th scope="col">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activityRows.map((row) => (
                        <tr key={row.event + row.time}>
                          <td style={{ fontWeight: 600, color: "var(--ink)" }}>{row.event}</td>
                          <td>{row.detail}</td>
                          <td>{row.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: "0.95rem", marginTop: "26px" }}>System status</h3>
                {[
                  { label: "Document storage", value: "68% used" },
                  { label: "Monthly upload quota", value: "42% used" },
                  { label: "Backup coverage", value: "91% covered" },
                ].map((item) => (
                  <div className="settings-row" key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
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
              title="The dashboard is only half of the admin story"
              text="The admin module page covers responsibilities, role access, tenant isolation and the overall system workflow."
              actions={[
                { to: "/modules/admin", label: "Open admin module", icon: "bi-buildings" },
                { to: "/gallery", label: "Real portal screenshots", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
