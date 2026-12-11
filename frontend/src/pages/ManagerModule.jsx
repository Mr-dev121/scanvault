import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const responsibilities = [
  "Sign in to the portal with manager credentials issued by the company admin.",
  "Create field user accounts, up to the limit assigned by the admin.",
  "Review folders and documents uploaded by their own team.",
  "Monitor photo, user and storage totals for the group.",
  "Report activity upward without seeing other managers' teams.",
  "Keep their own profile and password secure.",
];

const team = [
  { name: "saurabh", email: "saurabh@eipl.com", photos: 128, status: "Active" },
  { name: "field.ops", email: "ops@eipl.com", photos: 96, status: "Active" },
  { name: "kiran.m", email: "kiran@eipl.com", photos: 61, status: "Review" },
  { name: "site.team", email: "site@eipl.com", photos: 33, status: "Active" },
];

const queue = [
  { document: "Foundation-layout.pdf", user: "saurabh", folder: "Site A · Foundation", status: "Pending" },
  { document: "Client-signoff-11.jpg", user: "kiran.m", folder: "Client approvals", status: "Pending" },
  { document: "Safety-audit-nov.pdf", user: "field.ops", folder: "Safety reports", status: "Approved" },
  { document: "Handover-04.jpg", user: "saurabh", folder: "Site A · Foundation", status: "Approved" },
];

const activity = [
  { time: "Today · 09:42", text: "saurabh uploaded 4 media files to “Client approvals”." },
  { time: "Today · 08:15", text: "You created the user account field.ops." },
  { time: "Yesterday · 17:20", text: "field.ops created a subfolder inside Safety reports." },
  { time: "Yesterday · 14:05", text: "3 photos downloaded by the admin team from your group." },
  { time: "Mon · 11:30", text: "Monthly usage report generated for your workspace." },
];

const managerWorkflow = [
  { title: "Admin assigns the manager", text: "Company scope and a maximum user limit are set in the admin portal." },
  { title: "Manager creates users", text: "Each new field account consumes one unit of the assigned limit." },
  { title: "Users upload documents", text: "Captures arrive in folders that belong to the manager's group." },
  { title: "Manager reviews", text: "Documents are checked, downloaded or flagged for correction." },
  { title: "Reports roll upward", text: "Usage totals feed the admin dashboard without exposing unrelated data." },
];

export default function ManagerModule() {
  return (
    <>
      <PageHero
        eyebrow="Manager module · Tier 02"
        title="Run a field team without losing sight of the paper"
        text="The manager module is the middle layer of ScanVault: enough control to provision staff and review their documents, and strict limits so one manager never sees another team."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "Manager Module" }]}
        note="Route: /modules/manager"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Responsibilities"
                title="Provision, review, report — and stop there"
                text="A manager's workspace is scoped to their own group. The portal never renders another manager's panel or another company's folders."
              />
              <ul className="check-list">
                {responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="chip-row mt-32">
                <span className="chip chip--cyan">
                  <i className="bi bi-people" aria-hidden="true" /> Own team only
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-speedometer2" aria-hidden="true" /> Assigned quota
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-clipboard2-data" aria-hidden="true" /> Scoped reports
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <figure className="shot shot--dark">
                <img
                  src={publicAsset("/uploads/admin-manager-list.jpeg")}
                  alt="Real ScanVault portal screenshot of the manager list where user limits are assigned"
                />
              </figure>
              <p className="text-muted-vault" style={{ fontSize: "0.76rem", margin: "12px 0 0" }}>
                The admin sets each manager's limit here. More portal captures are in the{" "}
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
              eyebrow="User overview"
              title="Capacity is visible before it becomes a problem"
              text="The admin assigns a maximum number of users. The manager panel shows how much of that allowance is left and blocks new accounts when it reaches zero."
            />
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <div className="panel" style={{ height: "100%" }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 style={{ fontSize: "1.05rem", marginBottom: 0 }}>Team capacity</h3>
                  <span className="badge-soft">4 of 4 used</span>
                </div>
                <div className="meter" role="img" aria-label="Team capacity 4 of 4 users used">
                  <span className="meter__fill" style={{ width: "100%" }} />
                </div>
                <p className="text-muted-vault" style={{ fontSize: "0.82rem", marginTop: "10px" }}>
                  Allocated by the company admin. A manager cannot raise this limit.
                </p>

                <div className="demo-alert" style={{ marginTop: "4px" }}>
                  <i className="bi bi-exclamation-triangle" aria-hidden="true" />
                  <span>
                    <strong>Limit reached.</strong> Creating another user is blocked until the admin
                    increases the allowance.
                  </span>
                </div>

                <div className="btn-row" style={{ marginTop: "18px" }}>
                  <Button variant="outline" size="sm" icon="bi-person-plus" disabled>
                    Create user
                  </Button>
                  <Button variant="ghost" size="sm" icon="bi-envelope" className="d-none d-lg-inline-flex" disabled>
                    Request increase
                  </Button>
                </div>

                <p className="text-muted-vault" style={{ fontSize: "0.74rem", marginTop: "14px", marginBottom: 0 }}>
                  Demonstration of the guardrail. Buttons are disabled on purpose.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="panel" style={{ height: "100%" }}>
                <h3 style={{ fontSize: "1.05rem" }}>Assigned team</h3>
                <div className="table-wrap" style={{ border: 0 }}>
                  <table className="table-vault mini-table">
                    <thead>
                      <tr>
                        <th scope="col">User</th>
                        <th scope="col">Photos</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {team.map((member) => (
                        <tr key={member.email}>
                          <td>
                            <strong style={{ fontSize: "0.84rem" }}>{member.name}</strong>
                            <span style={{ display: "block", fontSize: "0.73rem", color: "var(--muted)" }}>
                              {member.email}
                            </span>
                          </td>
                          <td>{member.photos}</td>
                          <td>
                            <span
                              className="badge-soft"
                              style={
                                member.status === "Review"
                                  ? { background: "rgba(245,165,36,.14)", borderColor: "rgba(245,165,36,.4)", color: "#fcd34d" }
                                  : {}
                              }
                            >
                              {member.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-vault" style={{ fontSize: "0.74rem", marginBottom: 0 }}>
                  Sample demonstration data.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Document management"
                title="A review queue instead of a folder hunt"
                text="Uploaded documents are grouped by user and folder. A manager can open an item, check the scan quality and download it for the office record."
              />
              <p>
                Documents remain owned by the user who captured them. Reviewing does not copy the file
                into a manager folder, which keeps the audit trail intact.
              </p>
              <Button to="/features/admin-dashboard" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                See how admins audit the same data
              </Button>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="panel">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 style={{ fontSize: "1rem", marginBottom: 0 }}>Review queue</h3>
                  <span className="badge-soft">Sample data</span>
                </div>
                <div className="table-wrap">
                  <table className="table-vault mini-table">
                    <thead>
                      <tr>
                        <th scope="col">Document</th>
                        <th scope="col">User</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {queue.map((item) => (
                        <tr key={item.document}>
                          <td>
                            <strong style={{ fontSize: "0.83rem" }}>{item.document}</strong>
                            <span style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)" }}>
                              {item.folder}
                            </span>
                          </td>
                          <td>{item.user}</td>
                          <td>
                            <span
                              className="badge-soft"
                              style={
                                item.status === "Pending"
                                  ? { background: "rgba(245,165,36,.14)", borderColor: "rgba(245,165,36,.4)", color: "#fcd34d" }
                                  : { background: "rgba(16,185,129,.1)", borderColor: "rgba(16,185,129,.3)", color: "#6ee7b7" }
                              }
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Activity overview"
                title="A short, readable audit trail"
                text="Activity is filtered to the manager's own group, so the feed stays useful instead of becoming a company-wide log."
              />
              <ul className="timeline" style={{ borderColor: "rgba(148,178,214,.2)" }}>
                {activity.map((item) => (
                  <li key={item.text}>
                    <time>{item.time}</time>
                    <p style={{ margin: 0, color: "rgba(207,224,243,.86)", fontSize: "0.9rem" }}>{item.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="panel panel--navy">
                <h3>Reports & statistics</h3>
                <div className="stat-band" style={{ background: "rgba(148,178,214,.14)", border: 0 }}>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">04</div>
                    <div className="stat-band__label">Team users</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">318</div>
                    <div className="stat-band__label">Photos uploaded</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">07</div>
                    <div className="stat-band__label">Awaiting review</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">1.2 GB</div>
                    <div className="stat-band__label">Storage in use</div>
                  </div>
                </div>
                <div className="meter" style={{ marginTop: "22px", background: "rgba(148,178,214,.18)" }}>
                  <span className="meter__fill" style={{ width: "64%" }} />
                </div>
                <p style={{ fontSize: "0.8rem", marginTop: "10px" }}>
                  64% of the assigned storage allowance. Figures are demonstration values.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Manager workflow"
              title="How a manager fits into the chain"
              text="Five steps, all inside one scope boundary."
              center
            />
          </Reveal>
          <div className="grid-3">
            {managerWorkflow.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <div className="panel" style={{ height: "100%" }}>
                  <div className="workflow-step__index" style={{ marginBottom: "14px" }}>
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 style={{ fontSize: "1rem" }}>{step.title}</h3>
                  <p style={{ fontSize: "0.87rem", marginBottom: 0 }}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Follow the chain to the top"
              text="The admin module explains company-wide controls, tenant isolation and the capacity system that every manager inherits."
              actions={[
                { to: "/modules/admin", label: "Open admin module", icon: "bi-buildings" },
                { to: "/modules/user", label: "Back to user module", variant: "ghost", icon: "bi-phone" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
