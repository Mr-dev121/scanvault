import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const responsibilities = [
  "Set up your company workspace and its rules.",
  "Create manager accounts and set a user limit for each.",
  "Add company users, or move existing accounts here.",
  "See every document uploaded in the company.",
  "Check activity, usage and storage before reporting up.",
  "Control permissions, backups and deletions.",
];

const tiers = [
  {
    tier: "Level 1",
    role: "Company admin",
    scope: "Company only",
    icon: "bi-buildings",
    points: [
      "Manage managers and company users",
      "Open, view and download any company file",
      "See company totals: users, photos, storage",
      "Can never open another company",
    ],
  },
  {
    tier: "Level 2",
    role: "Manager",
    scope: "Team only",
    icon: "bi-people",
    points: [
      "Add their team members",
      "Check uploads from their users",
      "See only their team's numbers",
      "Never sees other managers' panels",
    ],
  },
  {
    tier: "Level 3",
    role: "App user",
    scope: "Phone only",
    icon: "bi-phone",
    points: [
      "Phone app only — no website login",
      "Open assigned folders and sub-folders",
      "Scan or upload photos and PDFs",
      "No admin screens, ever",
    ],
  },
];

const settings = [
  { icon: "bi-shield-lock", title: "Delete permission", text: "Deleting is separate from browsing — admins can limit who may delete." },
  { icon: "bi-calendar-check", title: "Back up photos", text: "Scheduled copies of uploads before any cleanup." },
  { icon: "bi-trash3", title: "Delete photos", text: "Bulk delete is guarded and logged — never mixed with normal checking." },
  { icon: "bi-link-45deg", title: "Folder links", text: "Share links that only work inside the signed-in workspace." },
  { icon: "bi-person-check", title: "Move user to company", text: "Existing accounts can switch companies without losing their files." },
  { icon: "bi-sliders", title: "Company settings", text: "Limits, storage and rules for the whole company." },
];

export default function AdminModule() {
  return (
    <>
      <PageHero
        eyebrow="For admins · Level 1"
        title="Full control — inside your company only"
        text="The admin runs the company: creates managers, sets limits and checks every document. Other companies stay completely invisible."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "Admin Module" }]}
        note="Route: /modules/admin"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Your job"
                title="You govern, you don't scan"
                text="Admins don't scan documents. They decide who can, how many accounts exist, and what happens to the data."
              />
              <ul className="check-list">
                {responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="chip-row mt-32">
                <span className="chip chip--cyan">
                  <i className="bi bi-buildings" aria-hidden="true" /> One company only
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-speedometer2" aria-hidden="true" /> Owns the limits
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-clipboard-data" aria-hidden="true" /> Full company view
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <figure className="shot">
                <img
                  src={publicAsset("/uploads/admin-dashboard-usage.jpeg")}
                  alt="ScanVault admin dashboard showing usage totals and a manager table"
                 
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="How access works"
              title="3 levels, 3 boundaries, zero leaks"
              text="Login roles limit the screens. Company separation limits the data. You need both — and ScanVault has both."
            />
          </Reveal>

          <div className="grid-3">
            {tiers.map((tier, index) => (
              <Reveal key={tier.role} delay={index * 70}>
                <div className="panel" style={{ height: "100%" }}>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="module-card__icon">
                      <i className={`bi ${tier.icon}`} aria-hidden="true" />
                    </div>
                    <span className="module-card__tier">{tier.tier}</span>
                  </div>
                  <h3 style={{ fontSize: "1.1rem" }}>{tier.role}</h3>
                  <div className="module-card__owner" style={{ marginBottom: "12px" }}>
                    {tier.scope} scope
                  </div>
                  <ul className="check-list" style={{ fontSize: "0.86rem" }}>
                    {tier.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Creating accounts"
              title="New accounts are a controlled step"
              text="Name, email, password and role are checked — and the form shows how many slots are left, so the cost is always clear."
            />
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <figure className="shot">
                <img
                  src={publicAsset("/uploads/admin-create-manager-filled.jpeg")}
                  alt="Create user form completed with a manager name, email, password and max limit of four"
                 
                />
              </figure>
            </Reveal>
            <Reveal delay={80}>
              <figure className="shot">
                <img
                  src={publicAsset("/uploads/admin-manager-list.jpeg")}
                  alt="Manager list table showing name, email, maximum limit, edit and delete actions"
                 
                />
              </figure>
            </Reveal>
          </div>

          <Reveal className="callout mt-32">
            <p>
              <strong>Good to know:</strong> the form shows “Total limit” and “Slots left”. At
              zero, creation stops with a clear message asking you to contact the super admin.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Checking documents"
                title="From whole company down to one folder"
                text="Start with user cards, open a user's folders, and check or download files for audit — all inside your company."
              />
              <ul className="check-list">
                <li>Photo totals per user show before you open any folder.</li>
                <li>Folder search jumps straight to the right place.</li>
                <li>Download and backup are always your explicit choice — never automatic.</li>
                <li>Every view stays inside your company's boundary.</li>
              </ul>
              <Button to="/features/admin-dashboard" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                See the dashboard demo
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <figure className="shot shot--dark">
                <img
                  src={publicAsset("/uploads/admin-user-photos.jpeg")}
                  alt="Admin users page with user cards showing total photo counts and a folder search field"
                 
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Safety controls"
              title="Important actions get an extra check"
              text="Deleting, backing up and moving users are kept apart from everyday browsing — so nothing happens by accident."
              center
            />
          </Reveal>
          <div className="grid-3">
            {settings.map((item, index) => (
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

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="The full loop"
                title="How the admin closes the loop"
                text="You start the chain and audit it: create managers, watch usage, adjust limits when needed."
              />
              <div className="workflow">
                {[
                  { title: "Set up company", text: "Workspace, storage rules and limits for your organisation." },
                  { title: "Create managers", text: "Each manager gets an account and a maximum user limit." },
                  { title: "Watch uploads", text: "Every user's photos and folders, visible in one place." },
                  { title: "Review activity", text: "Account changes, failed sign-ins and uploads — all logged." },
                  { title: "Adjust limits", text: "Raise or lower limits deliberately; changes show instantly." },
                ].map((step, index) => (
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

            <Reveal delay={100}>
              <figure className="shot">
                <img
                  src={publicAsset("/uploads/admin-creation-limit-reached.jpeg")}
                  alt="Create user screen blocked with the message that the user creation limit is reached"
                 
                />
              </figure>
              <figure className="shot" style={{ marginTop: "22px" }}>
                <img
                  src={publicAsset("/uploads/admin-assign-user-company.jpeg")}
                  alt="Assign user to company screen with a user selector"
                 
                />
              </figure>
            </Reveal>
          </div>

          <Reveal className="demo-note mt-44">
            <i className="bi bi-info-circle" aria-hidden="true" />
            <p>
              <strong>Note:</strong> screenshots are real. Demos elsewhere use sample data. This
              website can't create accounts or change the live system.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="That's the whole system"
              text="From a manager's limit to a user's scan — now you've seen it all. Browse the gallery for every screen."
              actions={[
                { to: "/gallery", label: "Open the gallery", icon: "bi-images" },
                { to: "/modules", label: "Back to modules", variant: "ghost", icon: "bi-layers" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
