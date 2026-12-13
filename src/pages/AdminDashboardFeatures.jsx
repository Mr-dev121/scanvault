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
    title: "Used vs. left",
    text: "One clear view of used capacity and what's still available — no table-reading needed.",
  },
  {
    icon: "bi-table",
    title: "Manager list",
    text: "Every manager with their limit, used spots and spots left — searchable.",
  },
  {
    icon: "bi-person-plus",
    title: "Create users",
    text: "One form makes a manager or a user, with checks on role, password and limit.",
  },
  {
    icon: "bi-images",
    title: "Photo explorer",
    text: "Tap a user card to open their folders, view files and download.",
  },
  {
    icon: "bi-shield-lock",
    title: "Permissions",
    text: "Delete and backup actions stay separate from browsing, to prevent accidents.",
  },
  {
    icon: "bi-diagram-3",
    title: "Move users between companies",
    text: "Assign an existing account to a company — no recreating, no lost files.",
  },
];

const activityRows = [
  { event: "Manager created", detail: "exmanager1 · limit 4", time: "09:30" },
  { event: "User account created", detail: "field.ops · role: user", time: "09:12" },
  { event: "Photos uploaded", detail: "3 files · Site A · Foundation", time: "08:55" },
  { event: "Weak password blocked", detail: "Password too weak — rejected", time: "08:40" },
  { event: "User moved to company", detail: "Account reassigned", time: "Yesterday" },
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
        title="Your control centre at a glance"
        text="The first screen after admin sign-in: totals, the manager table, and one-tap account creation."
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
                eyebrow="Overview"
                title="Three answers, instantly"
                text="How many people? How much storage? Has any manager hit their limit? The dashboard answers all three at a glance."
              />
              <ul className="check-list">
                <li>All users and managers in your company.</li>
                <li>Documents uploaded, by manager and by user.</li>
                <li>Storage used vs. your allowance.</li>
                <li>Recent changes that affect limits.</li>
                <li>Quick links to people and reports.</li>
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
                Real screenshot from the dashboard. More screens in the{" "}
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
              eyebrow="Key numbers"
              title="What the dashboard measures"
              text="Every number belongs to your company only. (The super admin is the only role who sees more.)"
              center
            />
          </Reveal>

          <Reveal className="stat-band">
            <div className="stat-band__item">
              <div className="stat-band__value">24</div>
              <div className="stat-band__label">People in the company</div>
            </div>
            <div className="stat-band__item">
              <div className="stat-band__value">06</div>
              <div className="stat-band__label">Managers added</div>
            </div>
            <div className="stat-band__item">
              <div className="stat-band__value">1,284</div>
              <div className="stat-band__label">Documents stored</div>
            </div>
            <div className="stat-band__item">
              <div className="stat-band__value">68%</div>
              <div className="stat-band__label">Storage used</div>
            </div>
          </Reveal>
          <p className="text-muted-vault center" style={{ fontSize: "0.78rem", marginTop: "14px" }}>
            Demo numbers — the live dashboard calculates these from real records.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Try it: the limit demo"
                title="Hit the limit. See what happens."
                text="The real portal refuses new users at zero slots left. Try it here — safely, with pretend data."
              />
              <p>
                Drag the slider to change the maximum, then add pretend users. At zero slots the
                button disables itself and explains why — just like the real "limit reached"
                screen.
              </p>
              <div className="demo-note">
                <i className="bi bi-laptop" aria-hidden="true" />
                <p>
                  Just a demo in your browser — nothing is saved and no real account is created.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="demo-control">
                <div className="demo-control__row">
                  <label htmlFor="limit-range" style={{ fontSize: "0.82rem", fontWeight: 600, color: "#fff" }}>
                    Maximum users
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
                      ? "Limit reached — no more users can be created. Ask the super admin for more slots."
                      : `${available} slot${available === 1 ? "" : "s"} still available.`}
                  </span>
                </div>

                <div className="btn-row" style={{ marginTop: "18px" }}>
                  <Button
                    size="sm"
                    icon="bi-person-plus"
                    disabled={blocked}
                    onClick={() => setCreated((current) => Math.min(current + 1, limit))}
                  >
                    Add a user (demo)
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
              title="Everything in the sidebar"
              text="Users, photos, folders and maintenance — grouped neatly in the left menu."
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
                title="Important changes, logged"
                text="Account changes and uploads are recorded here, because those are the events that affect limits and audits."
              />
              <p>
                The dashboard also shows system health (storage, backups). On this website those
                values are just for show — they're not connected to the live portal.
              </p>
              <Button to="/modules/admin" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                Meet the admin module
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

                <h3 style={{ fontSize: "0.95rem", marginTop: "26px" }}>System health</h3>
                {[
                  { label: "File storage", value: "68% used" },
                  { label: "Monthly uploads", value: "42% used" },
                  { label: "Backups done", value: "91% covered" },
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
              title="The dashboard is only half the story"
              text="The admin module page covers the full job: access rules, company separation and the complete workflow."
              actions={[
                { to: "/modules/admin", label: "Open admin module", icon: "bi-buildings" },
                { to: "/gallery", label: "Real dashboard photos", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
