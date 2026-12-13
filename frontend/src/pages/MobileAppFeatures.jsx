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
    text: "A friendly welcome screen with the ScanVault logo and one big sign-in button.",
  },
  {
    id: "login",
    image: publicAsset("/uploads/mobile-login-screen.jpeg"),
    title: "Secure sign-in",
    text: "Sign in with the account your manager gave you. The app checks you in, then loads your folders.",
  },
  {
    id: "folders",
    image: publicAsset("/uploads/mobile-folder-list.jpeg"),
    title: "Your folders",
    text: "Folders inside folders, with photo, video and PDF counts. Edit, share or delete from each card.",
  },
  {
    id: "upload",
    image: publicAsset("/uploads/mobile-upload-confirmation.jpeg"),
    title: "Confirm before upload",
    text: "Nothing leaves your phone until you confirm. The app then tells you the result.",
  },
  {
    id: "selection",
    image: publicAsset("/uploads/mobile-batch-selection.jpeg"),
    title: "Pick many at once",
    text: "Select several photos or PDFs in a folder, then upload them together in one tap.",
  },
];

const appFeatures = [
  {
    icon: "bi-camera",
    title: "Scan with the camera",
    text: "Scan a paper document into the folder you picked, then check the preview before saving.",
  },
  {
    icon: "bi-folder-plus",
    title: "Make sub-folders",
    text: "Create a sub-folder while you scan, so new work always lands in the right place.",
  },
  {
    icon: "bi-images",
    title: "Upload from gallery",
    text: "Choose existing photos or PDFs and upload them together — no one-by-one hassle.",
  },
  {
    icon: "bi-cloud-arrow-up",
    title: "Auto upload",
    text: "Turn on auto-upload and finished scans send themselves — after your confirmation.",
  },
  {
    icon: "bi-search",
    title: "Instant search",
    text: "Find folders and files from the top bar — no manual digging.",
  },
  {
    icon: "bi-shield-check",
    title: "Safe sign-in",
    text: "Your sign-in turns into a secure token. No token, no folders.",
  },
];

const appWorkflow = [
  "Open the app and sign in with your manager-given account.",
  "Pick your company space, then a folder — or make a new sub-folder.",
  "Scan with the camera, pick from your gallery, or add a PDF.",
  "Check the preview and confirm the upload.",
  "Your manager and admin can now see the file in their dashboards.",
];

export default function MobileAppFeatures() {
  return (
    <>
      <PageHero
        eyebrow="Phone app"
        title="The app that starts it all"
        text="The ScanVault phone app does one job really well: sign in → pick a folder → scan → confirm → upload."
        breadcrumb={[{ label: "Features", to: "/features" }, { label: "Phone App" }]}
        note="Live on Google Play · every screen here is a real photo of the app."
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Overview"
                title="Built for one hand and a stack of paper"
                text="You're standing on site, not sitting at a desk. So every main button sits within thumb reach at the bottom."
              />
              <p>
                The home screen shows the four things you actually do: open a folder, upload a
                photo, scan a new document, or make a sub-folder. Nothing else competes for
                attention.
              </p>
              <ul className="check-list">
                <li>Your manager creates your account — there's no public sign-up in the app.</li>
                <li>Every file belongs to your company and folder, automatically.</li>
                <li>Uploads are confirmed before they leave your phone.</li>
                <li>No admin controls on the phone — ever.</li>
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
                  <i className="bi bi-key" aria-hidden="true" /> Safe sign-in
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
              eyebrow="Screen tour"
              title="5 real screens, 5 clear jobs"
              text="Each screen does one task. These are real app photos — not mockups."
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
              eyebrow="What it does"
              title="Real features, zero exaggeration"
              text="Exactly how the live app works — in plain words."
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
                eyebrow="Step by step"
                title="From sign-in to your manager's screen"
                text="Five steps from phone to portal. Nothing uploads before you pick a folder."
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
              <strong>Real photos only:</strong> every phone image here is from the live Android
              app. Demos elsewhere use sample data and say so.
            </p>
          </Reveal>

          <div className="btn-row mt-32">
            <Button href={PLAY_STORE_URL} icon="bi-google-play">
              Get it on Google Play
            </Button>
            <Button to="/gallery" variant="outline" icon="bi-images">
              See all photos
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Follow a scan into the portal"
              text="See the workspace your scan lands in — and how managers check it."
              actions={[
                { to: "/modules/user", label: "Open the user module", icon: "bi-person-badge" },
                { to: "/modules/manager", label: "How managers check files", variant: "ghost", icon: "bi-people" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
