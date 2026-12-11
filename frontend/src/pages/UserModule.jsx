import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const categoryCards = [
  { icon: "bi-receipt", label: "Invoices", count: 24, note: "Purchase orders and billing documents" },
  { icon: "bi-clipboard-data", label: "Site reports", count: 18, note: "Progress, foundation and handover records" },
  { icon: "bi-shield-exclamation", label: "Safety", count: 11, note: "Briefings and inspection sheets" },
  { icon: "bi-patch-check", label: "Approvals", count: 9, note: "Signed client approvals" },
];

const responsibilities = [
  "Sign in to the mobile app with credentials issued by a manager.",
  "Browse only the folders assigned to their company and team.",
  "Capture documents with the camera or upload existing media.",
  "Create subfolders so new documents stay organised.",
  "Search, preview, download and share their own documents.",
  "Manage profile, auto-upload preference and session settings.",
];

export default function UserModule() {

  return (
    <>
      <PageHero
        eyebrow="User module · Tier 03"
        title="A calm personal workspace for captured documents"
        text="The user module is the mobile-first side of ScanVault: everything a field user needs to capture, organise and find their own documents, and nothing they should not see."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "User Module" }]}
        note="Route: /modules/user"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Responsibilities"
                title="What a user can and cannot do"
                text="The user scope is deliberately small. Access is issued by a manager, and administrative surfaces are never exposed on the device."
              />
              <ul className="check-list">
                {responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="chip-row mt-32">
                <span className="chip">
                  <i className="bi bi-phone" aria-hidden="true" /> App only
                </span>
                <span className="chip">
                  <i className="bi bi-folder" aria-hidden="true" /> Own folders
                </span>
                <span className="chip">
                  <i className="bi bi-lock" aria-hidden="true" /> No portal access
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100} className="split-visual">
              <div className="mockup-frame" style={{ display: "flex", justifyContent: "center" }}>
                <div className="phone-shot">
                  <img
                    src={publicAsset("/uploads/mobile-folder-list.jpeg")}
                    alt="ScanVault mobile app showing nested document folders"
                  />
                </div>
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", margin: "16px 0 0" }}>
                Real app screenshot · folder navigator. More screens are in the{" "}
                <Link to="/gallery">gallery</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Document types"
              title="Documents grouped by purpose"
              text="Categories group documents by purpose; folders group them by project or team. A document can be found from either direction."
              center
            />
          </Reveal>

          <div className="grid-4">
            {categoryCards.map((card, index) => (
              <Reveal key={card.label} delay={index * 60}>
                <div className="feature-card" style={{ textAlign: "center" }}>
                  <div className="feature-card__icon" style={{ margin: "0 auto 14px" }}>
                    <i className={`bi ${card.icon}`} aria-hidden="true" />
                  </div>
                  <div className="stat-band__value" style={{ fontSize: "1.5rem" }}>
                    {card.count}
                  </div>
                  <h3 style={{ fontSize: "1rem" }}>{card.label}</h3>
                  <p style={{ fontSize: "0.83rem" }}>{card.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-muted-vault center mt-32" style={{ fontSize: "0.78rem" }}>
            Counts are sample data used to demonstrate the user workspace.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Profile & settings"
                title="The few settings a field user actually changes"
                text="Profile screens stay short: company context, upload behaviour and session control."
              />
              <div className="panel panel--flat">
                <div className="settings-row">
                  <span>
                    <i className="bi bi-cloud-arrow-up" aria-hidden="true" /> Auto upload
                  </span>
                  <strong>Enabled</strong>
                </div>
                <div className="settings-row">
                  <span>
                    <i className="bi bi-people" aria-hidden="true" /> Shared with me
                  </span>
                  <strong>4 files</strong>
                </div>
                <div className="settings-row">
                  <span>
                    <i className="bi bi-box-arrow-right" aria-hidden="true" /> Log out
                  </span>
                  <strong>Ends session</strong>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="workflow">
                {[
                  { title: "Account issued", text: "A manager creates the user inside a company and shares credentials." },
                  { title: "Login with token", text: "The app receives a token and loads only the folders in scope." },
                  { title: "Capture & organise", text: "Scan or upload documents into a chosen folder." },
                  { title: "Upload confirmed", text: "The queued media is pushed to storage and visible to the manager." },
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
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Next: the manager who issued that account"
              text="See how a manager provisions users, watches uploads and stays inside their assigned quota."
              actions={[
                { to: "/modules/manager", label: "Open manager module", icon: "bi-people" },
                { to: "/features/mobile-app", label: "Mobile screens", variant: "ghost", icon: "bi-phone" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
