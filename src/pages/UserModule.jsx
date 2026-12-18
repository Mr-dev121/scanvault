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

/* How to use the app, step by step. */
const userSteps = [
  {
    title: "Get your account",
    text: "You do not register yourself. Your manager creates your account inside the company and gives you your sign-in details. This is done so that every user always belongs to the right company and team.",
  },
  {
    title: "Sign in securely",
    text: "Open the ScanVault app on your phone and sign in with the details you received. The app checks your login and loads only your folders — you will never see files from other teams or companies.",
  },
  {
    title: "Open or create a folder",
    text: "Open the folder for your project or work. If you need more order, create sub-folders — for example by site, by month, or by type of document. Good folders from day one make searching easy later.",
  },
  {
    title: "Scan or upload",
    text: "Point the camera at the paper and scan it, or upload a photo or PDF that is already on your phone. ScanVault accepts both, so you can use whichever is easier at the site.",
  },
  {
    title: "File it in the right place",
    text: "Save the document into the correct folder and give it a clear name — the date first, then the work, like “12-Nov · Site A bill”. A clear name helps you and your manager find the file in seconds.",
  },
  {
    title: "Find, view or download anytime",
    text: "Whenever you need a document again, search by name, folder or date. You can open it on your phone or download a copy. As soon as you upload, your manager can also see the file in their review queue.",
  },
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
        text="No more bills lost in a phone gallery or buried in chat threads. With ScanVault, every paper you scan on site lands in its proper folder, safely in the vault — ready for your manager to check, and easy for you to find again."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "User Module" }]}
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Your job in ScanVault"
                title="What you can do and what you can't do"
                text="Think of this module as your personal filing cabinet on your phone — everything you need to capture and organise your documents, and nothing you shouldn't see."
              />
              <p>
                Your space is deliberately small and safe. Your manager gives you access,
                your folders belong to your company and team, and admin screens never appear
                on your phone.
              </p>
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

      {/* ---------- How to use, step by step ---------- */}
      <section className="section section--navy">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Step by step"
                title="How to use the User Module"
                text="From first sign-in to a filed, searchable document in six simple steps. The whole routine takes less than a minute once you know it — and your manager can see every upload as soon as it lands."
                tone="dark"
              />
              <p>
                Tip: upload on the same day you scan. Short, regular uploads keep your
                manager's review queue clean and your folders effortless to search later.
              </p>
              <Button href="https://play.google.com/store/apps/details?id=com.techstrota.scanvault.business" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                Get the app on Google Play
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="workflow">
                {userSteps.map((step, index) => (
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

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Document types"
              title="Grouped by what they're for"
              text="Folders group your work by project or team; categories group it by purpose. Between the two, any file is only ever a search away — no more scrolling through camera rolls."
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
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Profile & settings"
                title="Only the settings you'll actually use"
                text="Short and simple by design: your company, how uploads work, and signing out safely. Nothing distracting, nothing you don't need."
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
              <SectionTitle
                eyebrow="Good habits"
                title="Scans your manager will thank you for"
                text="Thirty seconds of care at capture time saves everyone a search later."
              />
              <div className="panel panel--flat">
                <ul className="check-list" style={{ marginBottom: 0 }}>
                  <li>Scan in good light, flat and straight — one document per file.</li>
                  <li>Name files clearly: date first, then the work (for example “12-Nov · Site A bill”).</li>
                  <li>File into the right folder before you close the app.</li>
                  <li>Check the upload finished before you leave the site.</li>
                </ul>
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
