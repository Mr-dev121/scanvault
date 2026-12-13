import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const categoryCards = [
  { icon: "bi-receipt", label: "Invoices", count: 24, note: "Bills and billing papers" },
  { icon: "bi-clipboard-data", label: "Site reports", count: 18, note: "Progress and handover records" },
  { icon: "bi-shield-exclamation", label: "Safety", count: 11, note: "Safety talks and check sheets" },
  { icon: "bi-patch-check", label: "Approvals", count: 9, note: "Papers signed by clients" },
];

const responsibilities = [
  "Sign in with the account your manager gave you.",
  "See only the folders for your company and team.",
  "Scan with the camera, or upload a photo or PDF.",
  "Make sub-folders so new files stay tidy.",
  "Search, view, download and share your own documents.",
  "Update your profile and upload settings.",
];

export default function UserModule() {

  return (
    <>
      <PageHero
        eyebrow="For users · Level 3"
        title="Your own document space, on your phone"
        text="Everything a field user needs: scan, organise and find your documents — and nothing you shouldn't see."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "User Module" }]}
        note="Route: /modules/user"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Your job in ScanVault"
                title="What you can (and can't) do"
                text="Your space is deliberately small and safe. Your manager gives you access — admin screens never appear on your phone."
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
                Real screenshot · your folders. More screens in the{" "}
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
              title="Grouped by what they're for"
              text="Categories group by purpose; folders group by project or team. Find any file either way."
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
            Counts here are sample data, just to show how it looks.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Profile & settings"
                title="Only the settings you'll actually use"
                text="Short and simple: your company, how uploads work, and signing out safely."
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
                  <strong>Signs you out</strong>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="workflow">
                {[
                  { title: "Account ready", text: "Your manager creates your account inside the company and shares your sign-in details." },
                  { title: "Secure sign-in", text: "The app checks your sign-in and loads only your folders." },
                  { title: "Scan & sort", text: "Scan or upload into the folder you picked." },
                  { title: "Uploaded & visible", text: "Your file reaches the vault and your manager can see it." },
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
              title="Next: meet your manager"
              text="See how managers create accounts, check uploads and stay within their limit."
              actions={[
                { to: "/modules/manager", label: "Open manager module", icon: "bi-people" },
                { to: "/features/mobile-app", label: "See app screens", variant: "ghost", icon: "bi-phone" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
