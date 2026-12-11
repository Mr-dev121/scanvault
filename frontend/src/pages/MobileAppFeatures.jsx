import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

/* ------------------------------------------------------------------
   MOBILE APP FEATURES PAGE
   All screen data and page copy live in this file.
   The images below are real captures from the live Flutter app.
------------------------------------------------------------------- */

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.techstrota.scanvault.business";

const screens = [
  {
    id: "welcome",
    image: publicAsset("/uploads/mobile-welcome-screen.jpeg"),
    title: "Welcome screen",
    text: "A short branded welcome screen with the ScanVault identity and one sign-in button.",
  },
  {
    id: "login",
    image: publicAsset("/uploads/mobile-login-screen.jpeg"),
    title: "Secure sign-in",
    text: "The user signs in with the account issued by a manager. The app receives a token before loading any folder.",
  },
  {
    id: "folders",
    image: publicAsset("/uploads/mobile-folder-list.jpeg"),
    title: "Folder navigator",
    text: "Nested folders show image, video and PDF counts, with edit, share and delete actions on each card.",
  },
  {
    id: "upload",
    image: publicAsset("/uploads/mobile-upload-confirmation.jpeg"),
    title: "Upload confirmation",
    text: "Before anything leaves the phone, the app asks the user to confirm the queued files and reports the result.",
  },
  {
    id: "selection",
    image: publicAsset("/uploads/mobile-batch-selection.jpeg"),
    title: "Batch selection",
    text: "Select several photos or PDFs in a folder, then upload the batch in one confirmed action.",
  },
];

const appFeatures = [
  {
    icon: "bi-camera",
    title: "Camera capture",
    text: "Capture a paper document into a preset folder, then review the result before saving it.",
  },
  {
    icon: "bi-folder-plus",
    title: "Subfolder creation",
    text: "Create a subfolder while capturing so new work always lands in the right place.",
  },
  {
    icon: "bi-images",
    title: "Gallery upload",
    text: "Select existing photos or PDFs and upload them in a batch instead of one at a time.",
  },
  {
    icon: "bi-cloud-arrow-up",
    title: "Auto upload",
    text: "A drawer toggle lets the app push finished captures automatically, with a confirmation step.",
  },
  {
    icon: "bi-search",
    title: "Folder search",
    text: "Search folders and documents from the app bar without walking the tree manually.",
  },
  {
    icon: "bi-shield-check",
    title: "Token login",
    text: "Credentials are exchanged for a token, and no folder request succeeds without it.",
  },
];

const appWorkflow = [
  "Open the app and sign in with the account issued by a manager.",
  "Select the company workspace and choose a folder or create a subfolder.",
  "Capture with the camera, pick media from the device, or upload a PDF.",
  "Review the preview and confirm the upload when prompted.",
  "The manager and admin portals now show the document inside their scoped explorer.",
];

export default function MobileAppFeatures() {
  return (
    <>
      <PageHero
        eyebrow="Mobile application"
        title="The capture app that starts the whole workflow"
        text="Built with Flutter for Android, the ScanVault app is intentionally narrow: sign in, choose a folder, capture, confirm and upload."
        breadcrumb={[{ label: "Features", to: "/features" }, { label: "Mobile App" }]}
        note="Live on Google Play · every screen here is a real capture from the app."
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Overview"
                title="Designed for one hand and a stack of paper"
                text="The app assumes the user is standing on site, not sitting at a desk. Every primary action is reachable from the bottom tab bar."
              />
              <p>
                The home area repeats the four things a field user actually does: open a folder,
                upload existing media, scan a new document or create a subfolder. Nothing else
                competes for attention.
              </p>
              <ul className="check-list">
                <li>An account is created by a manager — there is no public sign-up inside the app.</li>
                <li>Every document inherits the company and folder scope of its owner.</li>
                <li>Uploads are confirmed before they leave the device.</li>
                <li>No administrative controls are exposed on the phone.</li>
              </ul>
              <div className="chip-row mt-32">
                <span className="chip chip--cyan">
                  <i className="bi bi-phone" aria-hidden="true" /> Flutter
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-android2" aria-hidden="true" /> Android only
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-google-play" aria-hidden="true" /> On Google Play
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-key" aria-hidden="true" /> Sanctum token
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100} className="split-visual">
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="phone-shot">
                  <img
                    src={publicAsset("/uploads/mobile-folder-list.jpeg")}
                    alt="Real ScanVault mobile app screenshot showing nested document folders"
                  />
                </div>
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", marginTop: "16px" }}>
                Real app screenshot · folder navigator
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Screen walkthrough"
              title="Five real screens, five clear jobs"
              text="Each screen exists to complete one task. These are real app captures, not generated mockups."
              center
            />
          </Reveal>

          <div className="phone-grid">
            {screens.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 80}>
                <div className="phone-item">
                  <div className="phone-shot">
                    <img src={item.image} alt={`ScanVault mobile app: ${item.title}`} />
                  </div>
                  <div className="phone-item__text">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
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
              eyebrow="Feature explanations"
              title="What the app does, without exaggerating"
              text="These are the real interactions of the Flutter application, exactly as they work in the live app."
              center
            />
          </Reveal>
          <div className="grid-3">
            {appFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 55}>
                <div className="feature-card">
                  <div className="feature-card__icon">
                    <i className={`bi ${feature.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Application workflow"
                title="From sign-in to the review queue"
                text="Five steps connect the phone to the portals. Nothing is uploaded before a folder is chosen."
              />
              <div className="workflow">
                {appWorkflow.map((step, index) => (
                  <div className="workflow-step" key={step}>
                    <span className="workflow-step__index">0{index + 1}</span>
                    <div>
                      <p style={{ margin: 0, color: "rgba(207,224,243,.88)", fontSize: "0.9rem" }}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="mockup-frame" style={{ display: "flex", justifyContent: "center" }}>
                <div className="phone-shot">
                  <img
                    src={publicAsset("/uploads/mobile-create-subfolder.jpeg")}
                    alt="Real ScanVault mobile app screenshot of the create subfolder dialog"
                  />
                </div>
              </div>
              <p
                className="text-muted-vault center"
                style={{ fontSize: "0.76rem", marginTop: "16px", color: "rgba(184,207,232,.7)" }}
              >
                Real app screenshot · create subfolder
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal className="demo-note">
            <i className="bi bi-info-circle" aria-hidden="true" />
            <p>
              <strong>Real captures only:</strong> every phone image on this page comes from the
              live Android app. The interactive demos elsewhere on the site use sample data and are
              labelled as demonstrations.
            </p>
          </Reveal>

          <div className="btn-row mt-32">
            <Button href={PLAY_STORE_URL} icon="bi-google-play">
              Get it on Google Play
            </Button>
            <Button to="/gallery" variant="outline" icon="bi-images">
              View the full gallery
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Follow a document from the phone into the portal"
              text="The User Module page shows the workspace a capture lands in, with a working sample document filter."
              actions={[
                { to: "/modules/user", label: "Open the user module", icon: "bi-person-badge" },
                { to: "/modules/manager", label: "Manager review flow", variant: "ghost", icon: "bi-people" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
