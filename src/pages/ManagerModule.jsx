import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const responsibilities = [
  "Sign in with the manager account the admin gave you.",
  "Create team accounts — up to the limit the admin set.",
  "Check the folders and documents your team uploads.",
  "Watch photo, user and storage totals for your team.",
  "Send reports upward — without seeing other teams.",
  "Keep your profile and password safe.",
];

/* Demo team — realistic sample users for the interactive limit demo below.
   Photo counts add up to the 318 shown in Reports & statistics. */
const initialTeam = [
  { name: "Rahul Patel", email: "rahul.patel@company.com", photos: 128, status: "Active" },
  { name: "Sneha Desai", email: "sneha.desai@company.com", photos: 96, status: "Active" },
  { name: "Amit Shah", email: "amit.shah@company.com", photos: 61, status: "Review" },
  { name: "Priya Nair", email: "priya.nair@company.com", photos: 33, status: "Active" },
];

/* Added one by one when the visitor clicks “Create user” in the demo. */
const extraTeam = [
  { name: "Vikram Mehta", email: "vikram.mehta@company.com", photos: 0, status: "Active" },
  { name: "Neha Gupta", email: "neha.gupta@company.com", photos: 0, status: "Active" },
  { name: "Karan Joshi", email: "karan.joshi@company.com", photos: 0, status: "Active" },
  { name: "Divya Iyer", email: "divya.iyer@company.com", photos: 0, status: "Active" },
];

const queue = [
  { document: "Foundation-layout.pdf", user: "Rahul Patel", folder: "Site A · Foundation", status: "Pending" },
  { document: "Client-signoff-11.jpg", user: "Amit Shah", folder: "Client approvals", status: "Pending" },
  { document: "Safety-audit-nov.pdf", user: "Sneha Desai", folder: "Safety reports", status: "Approved" },
  { document: "Handover-04.jpg", user: "Rahul Patel", folder: "Site A · Foundation", status: "Approved" },
];

const activity = [
  { time: "Today · 09:42", text: "Rahul Patel uploaded 4 media files to “Client approvals”." },
  { time: "Today · 08:15", text: "You created the user account Sneha Desai." },
  { time: "Yesterday · 17:20", text: "Sneha Desai created a subfolder inside Safety reports." },
  { time: "Yesterday · 14:05", text: "3 photos downloaded by the admin team from your group." },
  { time: "Mon · 11:30", text: "Monthly usage report generated for your workspace." },
];

/* How to use the manager portal, step by step. */
const managerSteps = [
  {
    title: "Sign in as manager",
    text: "The company admin creates your manager account and sets your user limit. When you sign in, you enter only your own team workspace — another manager's team and other companies are never visible to you.",
  },
  {
    title: "Check your user limit",
    text: "Before adding anyone, look at your team capacity. Your panel shows your maximum users, how many accounts are created, and how many slots are still left — so there are no surprises later.",
  },
  {
    title: "Create your team users",
    text: "Add each team member with a name, email and password. Every new account uses one slot of your limit. When all slots are used, creation pauses automatically until the admin raises your limit.",
  },
  {
    title: "Your team scans from site",
    text: "Your team members sign in to the phone app and upload their scans. Every file lands in a folder that belongs to your group, ready for you to check — nothing is mixed with other teams.",
  },
  {
    title: "Review the queue",
    text: "Open each upload in your review queue and check that the scan is clear and complete. Download the files you need for the office record, and tell the user if anything needs to be scanned again.",
  },
  {
    title: "Report upward, stay in scope",
    text: "Your team's totals — users, photos and storage — go up to the admin dashboard automatically. You always control only your own team, and your reports respect that boundary.",
  },
];

export default function ManagerModule() {
  /* Interactive limit demo: starts healthy (4 of 6 used). “Create user”
     adds a real row to the team table until the limit is reached; then
     creation blocks, and “Request increase” raises the limit like an
     admin would. “Reset demo” restores the starting state. */
  const [teamMembers, setTeamMembers] = useState(initialTeam);
  const [limit, setLimit] = useState(6);
  const used = teamMembers.length;
  const slotsLeft = limit - used;
  const blocked = slotsLeft <= 0;

  const createUser = () => {
    if (blocked) return;
    const next = extraTeam[used - initialTeam.length];
    if (next) setTeamMembers((current) => [...current, next]);
  };

  const resetDemo = () => {
    setTeamMembers(initialTeam);
    setLimit(6);
  };

  return (
    <>
      <PageHero
        eyebrow="For managers · Level 2"
        title="Run your team. Never lose a document again."
        text="You are the bridge between the field and the office. Build your team in minutes, watch every scan arrive in one tidy queue, and sign off the work with confidence — all inside clear limits, and only ever seeing your own people."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "Manager Module" }]}
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Your job"
                title="Add people. Check work. Report up."
                text="Everything a team leader needs, nothing they don't: your workspace covers only your group, so you can focus on your people's work."
              />
              <p>
                You'll never see another manager's panel or another company's folders.
                Within your boundary, you have full control — creating accounts, checking
                scans and reporting totals upward.
              </p>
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
                  <i className="bi bi-speedometer2" aria-hidden="true" /> Your user limit
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-clipboard2-data" aria-hidden="true" /> Team reports only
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
                The admin sets each manager's limit here. More screens in the{" "}
                <Link to="/gallery">gallery</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- How to use, step by step ---------- */}
      <section className="section section--navy">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Step by step"
                title="How to use the Manager Module"
                text="Six steps take you from first sign-in to a reviewed, reported team. Everything happens inside your limit and your boundary — the system enforces both, so you never have to police them yourself."
                tone="dark"
              />
              <p>
                Tip: check your review queue daily. A quick glance each morning keeps
                uploads flowing and catches unclear scans while the team is still on site.
              </p>
              <Button to="/modules/user" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                See what your team sees
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="workflow">
                {managerSteps.map((step, index) => (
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
            <SectionTitle
              eyebrow="Your team limit"
              title="See your limit before it stops you"
              text="The admin sets your maximum users. Your panel always shows what's left — and pauses new accounts at zero. Try it live: create users until you reach the limit, then request an increase."
            />
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <div className="panel" style={{ height: "100%" }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 style={{ fontSize: "1.05rem", marginBottom: 0 }}>Team capacity</h3>
                  <span className="badge-soft">
                    {used} of {limit} used
                  </span>
                </div>
                <div className="meter" role="img" aria-label={`Team capacity ${used} of ${limit} users used`}>
                  <span
                    className="meter__fill"
                    style={{ width: `${limit === 0 ? 0 : Math.min((used / limit) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-muted-vault" style={{ fontSize: "0.82rem", marginTop: "10px" }}>
                  Set by the company admin. Only the admin can raise it.
                </p>

                {blocked ? (
                  <div className="demo-alert" style={{ marginTop: "4px" }} role="status">
                    <i className="bi bi-exclamation-triangle" aria-hidden="true" />
                    <span>
                      <strong>Limit reached.</strong> New users are blocked until the admin raises
                      your limit — try “Request increase” below.
                    </span>
                  </div>
                ) : (
                  <div className="demo-alert demo-alert--ok" style={{ marginTop: "4px" }} role="status">
                    <i className="bi bi-check-circle" aria-hidden="true" />
                    <span>
                      <strong>
                        {slotsLeft} slot{slotsLeft === 1 ? "" : "s"} left.
                      </strong>{" "}
                      You can still create users — click “Create user” and watch the team list grow.
                    </span>
                  </div>
                )}

                <div className="btn-row" style={{ marginTop: "18px" }}>
                  <Button size="sm" icon="bi-person-plus" disabled={blocked} onClick={createUser}>
                    Create user
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon="bi-envelope"
                    onClick={() => setLimit((current) => current + 2)}
                  >
                    Request increase
                  </Button>
                  <Button variant="ghost" size="sm" icon="bi-arrow-counterclockwise" onClick={resetDemo}>
                    Reset demo
                  </Button>
                </div>
                <p className="text-muted-vault" style={{ fontSize: "0.76rem", margin: "12px 0 0" }}>
                  Live demo — the real portal behaves exactly like this.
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
                      {teamMembers.map((member) => (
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
                eyebrow="Checking documents"
                title="A tidy review queue, not a folder hunt"
                text="Files arrive grouped by user and folder. Open one, check the scan looks clear, and download it for the office record."
              />
              <p>
                Files stay owned by the person who scanned them. Checking a file doesn't copy it
                — so the full history stays intact.
              </p>
              <Button to="/features/admin-dashboard" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                See how the admin checks everything
              </Button>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="panel">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 style={{ fontSize: "1rem", marginBottom: 0 }}>Review queue</h3>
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
                eyebrow="Recent activity"
                title="A short, readable history"
                text="Activity shows only your group's work — useful updates, not a company-wide noise feed."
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
                    <div className="stat-band__value">{String(teamMembers.length).padStart(2, "0")}</div>
                    <div className="stat-band__label">Team members</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">318</div>
                    <div className="stat-band__label">Photos uploaded</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">07</div>
                    <div className="stat-band__label">Waiting for review</div>
                  </div>
                  <div className="stat-band__item" style={{ background: "transparent" }}>
                    <div className="stat-band__value">1.2 GB</div>
                    <div className="stat-band__label">Storage used</div>
                  </div>
                </div>
                <div className="meter" style={{ marginTop: "22px", background: "rgba(148,178,214,.18)" }}>
                  <span className="meter__fill" style={{ width: "64%" }} />
                </div>
                <p style={{ fontSize: "0.8rem", marginTop: "10px" }}>
                  64% of your storage allowance.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Meet the boss: the admin"
              text="Admins control the whole company and set every manager's limit. See how it all connects."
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
