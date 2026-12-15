import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { publicAsset } from "../utils/helpers.js";
import { features, captureSteps, capabilities } from "../data/content.js";

/* ------------------------------------------------------------------
   FEATURES PAGE
   The feature list, filters and small card component are all here.
------------------------------------------------------------------- */

function FeatureCard({ icon, title, text, tag }) {
  return (
    <div className="feature-card">
      <div className="feature-card__icon">
        <i className={`bi ${icon}`} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      {tag && <span className="feature-card__tag">{tag}</span>}
    </div>
  );
}

function CapabilityCell({ value }) {
  if (value === true) {
    return (
      <span style={{ color: "var(--teal)", fontWeight: 600 }}>
        <i className="bi bi-check-circle-fill" aria-hidden="true" /> Yes
      </span>
    );
  }
  if (value === false) {
    return (
      <span style={{ color: "#a4b0c0" }}>
        <i className="bi bi-dash-circle" aria-hidden="true" /> No
      </span>
    );
  }
  return <span style={{ color: "var(--text)", fontWeight: 500 }}>{value}</span>;
}

export default function Features() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Everything you need to go paperless"
        text="ScanVault connects the phone used in the field with the manager and admin dashboards used in the office. Together, these tools turn scattered paper photographs into a controlled document workflow—from the first scan and upload through organisation, review and secure storage."
        breadcrumb={[{ label: "Features" }]}
      />

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Complete document workflow"
              title="Built for capture, control and clear accountability"
              text="Explore the practical capabilities that help teams reduce lost paperwork, keep files organised and make sure that every document is available only to the right people."
              center
            />
          </Reveal>

          <div className="grid-3">
            {features.map((feature, index) => (
              <Reveal key={feature.id} delay={index * 55}>
                <FeatureCard {...feature} />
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
                eyebrow="How scanning works"
                title="From camera to dashboard in 4 steps"
                text="Every file belongs to a folder. Every folder belongs to a company. No exceptions."
              />
              <div className="workflow">
                {captureSteps.map((step, index) => (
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

            <Reveal variant="right" delay={110} className="split-visual">
              <div className="phone-shot phone-shot--center">
                <img
                  src={publicAsset("/uploads/mobile-upload-confirmation.jpeg")}
                  alt="ScanVault mobile app asking the user to confirm an upload"
                />
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", marginTop: "14px" }}>
                Real screenshot · confirming an upload
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Who can do what"
              title="Clear rules, no confusion"
              text="This table shows exactly what each role can do — the fastest way to understand ScanVault."
            />
          </Reveal>

          <Reveal>
            <div className="table-wrap">
              <table className="table-vault">
                <caption className="visually-hidden">Capabilities by ScanVault role</caption>
                <thead>
                  <tr>
                    <th scope="col">Capability</th>
                    <th scope="col">User</th>
                    <th scope="col">Manager</th>
                    <th scope="col">Admin</th>
                  </tr>
                </thead>
                <tbody>
                  {capabilities.map((row) => (
                    <tr key={row.capability}>
                      <th
                        scope="row"
                        style={{
                          textTransform: "none",
                          fontSize: "0.86rem",
                          letterSpacing: 0,
                          background: "transparent",
                          color: "var(--ink)",
                        }}
                      >
                        {row.capability}
                      </th>
                      <td><CapabilityCell value={row.user} /></td>
                      <td><CapabilityCell value={row.manager} /></td>
                      <td><CapabilityCell value={row.admin} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Go deeper"
              title="Two pages worth a closer look"
              text="The phone app and the admin dashboard deserve more than a small card — here they are, up close."
              center
            />
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <div className="panel">
                <div className="feature-card__icon">
                  <i className="bi bi-phone" aria-hidden="true" />
                </div>
                <h3>The phone app, screen by screen</h3>
                <p>
                  See every screen of the app: welcome, sign-in, folders, scanning, search and
                  profile — in order.
                </p>
                <Button to="/features/mobile-app" variant="outline" iconRight="bi-arrow-right">
                  See the phone app
                </Button>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="panel">
                <div className="feature-card__icon">
                  <i className="bi bi-speedometer2" aria-hidden="true" />
                </div>
                <h3>The dashboard, up close</h3>
                <p>
                  A guided tour of the admin dashboard — including the limit rule that stops new
                  accounts when a manager is full. See exactly how it works.
                </p>
                <Button to="/features/admin-dashboard" variant="outline" iconRight="bi-arrow-right">
                  See the dashboard
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="See each feature at work in its module"
              text="Every feature belongs to a role. Open a module to see real screens and the full story."
              actions={[
                { to: "/modules", label: "Meet the modules", icon: "bi-layers" },
                { to: "/gallery", label: "Browse real screenshots", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}