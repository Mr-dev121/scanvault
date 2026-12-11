import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const responsibilities = [
  "Configure the company workspace and its operating boundaries.",
  "Create manager accounts and allocate a maximum user limit to each.",
  "Create company users or assign existing accounts to the organisation.",
  "Monitor every document uploaded inside the company.",
  "Review activity, usage and storage reports before reporting upward.",
  "Control permissions, backups and destructive actions.",
];

const tiers = [
  {
    tier: "Tier 01",
    role: "Company admin",
    scope: "Company restricted",
    icon: "bi-buildings",
    points: [
      "Manage assigned managers and company users",
      "Browse folders, preview and download any company image",
      "See organisation totals for users, photos and storage",
      "Cannot access or manage adjacent company nodes",
    ],
  },
  {
    tier: "Tier 02",
    role: "Manager",
    scope: "Group restricted",
    icon: "bi-people",
    points: [
      "Provision assigned operational staff",
      "Review uploads from their own users",
      "See metrics for their sub-tenant only",
      "No access to other managers' panels",
    ],
  },
  {
    tier: "Tier 03",
    role: "Application user",
    scope: "Device specific",
    icon: "bi-phone",
    points: [
      "Mobile application access only",
      "Browse assigned folders and subfolders",
      "Capture or batch-upload media",
      "No visibility of admin endpoints",
    ],
  },
];

const settings = [
  { icon: "bi-shield-lock", title: "Delete permissions", text: "Destructive actions are separated from ordinary browsing and can be restricted." },
  { icon: "bi-calendar-check", title: "Backup photos", text: "Scheduled copies of uploaded media before any cleanup operation." },
  { icon: "bi-trash3", title: "Delete photos", text: "Bulk removal is guarded, audited and never mixed with normal review." },
  { icon: "bi-link-45deg", title: "Folder link page", text: "Controlled sharing links that stay inside the authenticated workspace." },
  { icon: "bi-person-check", title: "Assign user to company", text: "Existing accounts move between tenant scopes without losing their records." },
  { icon: "bi-sliders", title: "Workspace settings", text: "Company-level configuration for limits, storage and operational policy." },
];

export default function AdminModule() {
  return (
    <>
      <PageHero
        eyebrow="Admin module · Tier 01"
        title="The top of the chain, inside a hard company boundary"
        text="The company admin configures the workspace, creates managers, allocates capacity and audits every document — without ever seeing another company's data."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "Admin Module" }]}
        note="Route: /modules/admin"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Responsibilities"
                title="Governance rather than day-to-day capture"
                text="Admins do not scan documents. They decide who can, how many accounts may exist, and what happens to the data afterwards."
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
                  <i className="bi bi-clipboard-data" aria-hidden="true" /> Full audit view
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
              eyebrow="Access model"
              title="Three tiers, three scopes, no leakage"
              text="Role-based authentication limits the interface, and company-level isolation limits the data. Both are required; either alone would be insufficient."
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
              eyebrow="User & manager management"
              title="Creating an account is a controlled event"
              text="Name, email, password and role are validated, and the remaining allowance is shown on the form itself so the admin knows the cost of the action."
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
              <strong>Observed guardrail:</strong> the portal displays “Total Max Limit” and “Available
              Max Limit” beside the form. Once the available limit reaches zero, the create screen
              explains that the user creation limit is reached and asks the admin to contact the super
              admin.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Document monitoring"
                title="From company totals down to one folder"
                text="The photo explorer starts with user cards, then drills into that user's folder tree. Admins can inspect directories and batch-download media for an audit."
              />
              <ul className="check-list">
                <li>Per-user photo totals appear before opening a folder.</li>
                <li>Folder search filters the tree instead of paginating everything.</li>
                <li>Download and backup actions are explicit, never automatic.</li>
                <li>Every view stays inside the company's tenant boundary.</li>
              </ul>
              <Button to="/features/admin-dashboard" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                Open the dashboard feature page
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
              eyebrow="Settings & controls"
              title="The actions that deserve friction"
              text="Deleting documents, backing up media and assigning tenants are separated from everyday browsing so they cannot be triggered by accident."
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
                eyebrow="Overall system workflow"
                title="How the admin closes the loop"
                text="The admin both starts and audits the chain: creates the manager, receives the usage report, and decides when capacity changes."
              />
              <div className="workflow">
                {[
                  { title: "Configure company", text: "Workspace, storage policy and limits are set for the organisation." },
                  { title: "Create managers", text: "Each manager receives an account and a maximum user allowance." },
                  { title: "Monitor uploads", text: "Photos and folders from every user are visible inside the company scope." },
                  { title: "Review activity", text: "Account changes, validation failures and uploads are auditable." },
                  { title: "Adjust capacity", text: "Limits are increased or reduced deliberately, with the effect visible immediately." },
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
              <strong>Scope note:</strong> the screenshots are real captures from the ScanVault portal.
              The interactive demos elsewhere on this site use sample data. This website cannot create
              accounts, download documents or change limits on the live system.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="That is the whole ecosystem"
              text="From a manager's quota to a field user's scan, every surface is now documented. Browse the gallery for the complete visual record."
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
