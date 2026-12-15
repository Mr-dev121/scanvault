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
    step: "First view",
    text: "The opening screen introduces ScanVault and provides a clear route to sign in. It keeps the first experience simple: open the app, continue to the login screen and enter the account details provided by your manager.",
  },
  {
    id: "login",
    image: publicAsset("/uploads/mobile-login-screen.jpeg"),
    title: "Secure sign-in",
    step: "Sign in",
    text: "Users sign in with the account created for them by their manager; the app does not offer public registration. After authentication, the app loads only the folders and documents connected to that user's company and team.",
  },
  {
    id: "folders",
    image: publicAsset("/uploads/mobile-folder-list.jpeg"),
    title: "Your folders",
    step: "Choose a location",
    text: "The folder list presents the document structure in a practical hierarchy. Folder cards show their contents and can provide actions for organising files, so a user can open the correct destination before scanning or uploading.",
  },
  {
    id: "upload",
    image: publicAsset("/uploads/mobile-upload-confirmation.jpeg"),
    title: "Confirm before upload",
    step: "Review and confirm",
    text: "Before a document leaves the phone, the app shows a confirmation step. This gives the user a final opportunity to review the action and avoid sending files from the wrong folder or in the wrong batch.",
  },
  {
    id: "selection",
    image: publicAsset("/uploads/mobile-batch-selection.jpeg"),
    title: "Pick many at once",
    step: "Prepare a batch",
    text: "Where multiple documents belong in one place, the app supports selecting more than one photo or PDF. The user can review the selected items together before starting the shared upload process.",
  },
  {
    id: "subfolder",
    image: publicAsset("/uploads/mobile-create-subfolder.jpeg"),
    title: "Create a sub-folder",
    step: "Keep structure clear",
    text: "The sub-folder screen allows a user to divide a main folder into a more specific working category. A name such as a project, month or site helps everyone find documents consistently later.",
  },
];

const appFeatures = [
  {
    icon: "bi-camera",
    title: "Scan with the camera",
    text: "Use the phone camera to capture a bill, signed form, report or handover document. A preview gives you the chance to check readability before the file is assigned to a folder and prepared for upload.",
  },
  {
    icon: "bi-folder-plus",
    title: "Make sub-folders",
    text: "Organise a document collection before it becomes crowded. Sub-folders can represent a client, site, month or document type, allowing users to keep individual files in a location that matches the team's working process.",
  },
  {
    icon: "bi-images",
    title: "Upload from gallery",
    text: "Documents do not always need to be photographed again. Existing images and PDFs can be selected from the phone and sent through the same folder-based upload process, reducing repeated data entry and avoiding unnecessary retakes.",
  },
  {
    icon: "bi-search",
    title: "Instant search",
    text: "Search for a document instead of manually opening every folder. Name, folder and date information help users locate the correct record quickly, especially when a project contains many bills or reports.",
  },
  {
    icon: "bi-shield-check",
    title: "Safe sign-in",
    text: "The app uses secure account authentication to determine which folders and files a user may open. A person cannot use the phone app to enter the admin portal or view another company's documents.",
  },
  {
    icon: "bi-cloud-arrow-up",
    title: "Clear upload confirmation",
    text: "The upload process is connected to the selected folder and company rather than acting as an anonymous file dump. The app confirms the transfer result, helping users identify a successful upload or repeat a failed attempt.",
  },
];

const appWorkflow = [
  {
    title: "Open the app and sign in",
    text: "Launch ScanVault and use the account created by your manager. Your account identifies the correct company and team; do not share sign-in details or allow another person to work under your identity.",
  },
  {
    title: "Choose the destination folder",
    text: "Open the company folder structure and move through the main folders until you reach the location that matches the document. You can create a sub-folder first if the subject or project does not already have a destination.",
  },
  {
    title: "Add the document",
    text: "Take a new picture with the camera, select an existing photo from the gallery or choose a PDF already stored on the device. Keep the complete document inside the frame and check that names, dates and amounts remain readable.",
  },
  {
    title: "Review before saving",
    text: "Open the preview and confirm that the correct page and file have been selected. If the image is blurred or incomplete, rescan or replace it before continuing. Good review at this point prevents extra work later.",
  },
  {
    title: "Confirm the upload",
    text: "Check the destination folder and selected file count, then confirm the upload. Wait for the app's success or failure response rather than closing the process immediately.",
  },
  {
    title: "Let managers review the file",
    text: "After the upload succeeds, the file becomes available to authorised managers and admins through their normal dashboards. Access remains limited to the company and the team rules of the signed-in user.",
  },
];

export default function MobileAppFeatures() {
  return (
    <>
      <PageHero
        eyebrow="Phone app"
        title="The app that starts it all"
        text="The ScanVault Android app turns a physical document into an organised digital record. Sign in with your manager-created account, choose the correct folder, capture or select a file, review it and upload it for secure team review."
        breadcrumb={[{ label: "Features", to: "/features" }, { label: "Phone App" }]}
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Overview"
                title="Built for one hand and a stack of paper"
                text="The app is designed for field work, where a person may be standing at a site, holding a phone and managing paperwork between tasks."
              />
              <p>
                The main experience focuses on practical document actions rather than administrative
                dashboard controls. A user starts with the folders available to them, opens the
                destination, and can either photograph a new record or choose an existing image
                or PDF. The result is a simple and repeatable process that can be used even while
                working away from an office.
              </p>
              <p>
                The app does not turn a camera roll into an unlimited storage area. Every accepted
                document is connected to the signed-in account, a selected folder and the user's
                company. This connection makes files easier to organise and prevents information
                from being separated from the team that owns it.
              </p>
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
              title="A practical tour of the mobile app"
              text="The screens below show the normal journey from welcome and sign-in through folder selection, document review and sub-folder organisation. Each step is designed to answer one question clearly before the user moves to the next."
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
                    <span className="phone-item__step">{item.step}</span>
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
              title="The capabilities users use every day"
              text="These features support the complete document routine: capture, organise, find and transfer files without using a separate computer or mixing them with personal phone photos."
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
                title="From first sign-in to a reviewed document"
                text="Follow this routine for a consistent result. Each step adds the context needed for your file to remain easy to locate and available only to the authorised team."
              />
              <div className="workflow">
                {appWorkflow.map((step, index) => (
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
      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Continue from capture to review"
              text="Explore the user module for the complete phone workspace, or see how managers use the web portal to review documents from their team."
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
