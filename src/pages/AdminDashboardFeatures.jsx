import PageHero from "../components/PageHero.jsx";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { publicAsset } from "../utils/helpers.js";

const adminCapabilities = [
  {
    icon: "bi-speedometer2",
    title: "Company overview",
    text: "View the users and managers connected to your company, together with the documents and storage information needed for day-to-day administration.",
  },
  {
    icon: "bi-table",
    title: "Manager list",
    text: "Review each manager in your company and see their assigned user limit, current usage and remaining account capacity without navigating unrelated company data.",
  },
  {
    icon: "bi-person-plus",
    title: "Create accounts",
    text: "Add managers or users through controlled account forms. Required details and role checks help ensure that each account belongs to the correct company and responsibility level.",
  },
  {
    icon: "bi-images",
    title: "Review documents",
    text: "Open an authorised user's folders and uploaded files, review available documents and download material needed for company operations or record keeping.",
  },
  {
    icon: "bi-shield-lock",
    title: "Control access",
    text: "Use role restrictions to separate dashboard actions. Company separation remains in place, so an admin can work only with people and documents belonging to their own company.",
  },
  {
    icon: "bi-diagram-3",
    title: "Manage organisation",
    text: "Update account assignments and organisational information without creating duplicate records unnecessarily. Changes are made through the appropriate admin controls.",
  },
];

const adminWorkflow = [
  {
    title: "Open the admin dashboard",
    text: "Sign in with an authorised company-admin account. The dashboard displays only the organisation, users and documents assigned to that company.",
  },
  {
    title: "Review the manager list",
    text: "Check how many managers are active and review the number of user accounts assigned to each one. This gives you an immediate view of team capacity.",
  },
  {
    title: "Set a manager's user limit",
    text: "When a manager is created or updated, assign the maximum number of users that manager may add. The limit should reflect the company's planned team size.",
  },
  {
    title: "Create authorised accounts",
    text: "Add a manager or user using the correct role and company. Verify the account details before saving so that files and permissions remain associated with the right team.",
  },
  {
    title: "Monitor usage and documents",
    text: "Use the dashboard totals and user views to understand team activity, storage use and document uploads. Open individual folders only when a review or download is required.",
  },
  {
    title: "Maintain the limit",
    text: "When a manager reaches the set number of users, the system prevents extra accounts until the admin changes the limit. This keeps team growth planned and controlled.",
  },
];

export default function AdminDashboardFeatures() {
  return (
    <>
      <PageHero
        eyebrow="Admin dashboard"
        title="Your control centre at a glance"
        text="The admin dashboard provides a focused view of your company: managers, users, document activity and account limits. It gives an authorised administrator the controls needed to manage the organisation without exposing information from another company."
        breadcrumb={[
          { label: "Features", to: "/features" },
          { label: "Admin Dashboard" },
        ]}
      />

      <section className="section">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Overview"
                title="Manage the company from one workspace"
                text="Use the dashboard to review team structure, create accounts and check the documents associated with your organisation."
              />
              <p>
                The dashboard is intended for operational administration rather than everyday
                document capture. Admins review the overall structure, set the capacity for
                managers and open authorised records when a document needs to be checked or
                downloaded.
              </p>
              <p>
                The workspace remains limited to the signed-in company's data. It does not
                provide a path to another organisation's users or document folders.
              </p>
              <div className="chip-row mt-32">
                <span className="chip chip--cyan">
                  <i className="bi bi-shield-check" aria-hidden="true" /> Role-restricted
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <figure className="shot shot--dark">
                <img
                  src={publicAsset("/uploads/admin-manager-list.jpeg")}
                  alt="Real ScanVault portal screenshot of the manager list and assigned user limits"
                />
              </figure>
              <p className="text-muted-vault" style={{ fontSize: "0.76rem", margin: "12px 0 0" }}>
                Real screenshot from the dashboard. More screens in the{" "}
                <Link to="/gallery">gallery</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Core capabilities"
              title="What the admin dashboard controls"
              text="Each dashboard area has a specific purpose: account setup, team capacity, document review or company-level organisation."
              center
            />
          </Reveal>
          <div className="grid-3">
            {adminCapabilities.map((item, index) => (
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

      <section className="section section--navy">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Step by step"
              title="How to use the admin dashboard"
              text="The normal workflow starts with company access and ends with controlled account and document management."
            />
          </Reveal>
          <div className="workflow">
            {adminWorkflow.map((step, index) => (
              <Reveal key={step.title} delay={index * 55}>
                <div className="workflow-step">
                  <span className="workflow-step__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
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
              eyebrow="Manager limits"
              title="How user capacity stays controlled"
              text="A manager receives a maximum number of users. The dashboard shows usage and prevents new accounts after the assigned capacity is reached."
              center
            />
          </Reveal>
          <Reveal>
            <div className="panel" style={{ maxWidth: "820px", margin: "0 auto" }}>
              <p>
                For example, if an admin assigns a manager a limit of five users, that manager
                can create accounts until five users are active. When the limit is reached,
                account creation pauses until the admin increases or otherwise updates the
                allowance.
              </p>
              <p style={{ marginBottom: 0 }}>
                This rule keeps company growth deliberate. It prevents a team from exceeding
                the approved size and gives the admin a clear view of which managers still
                have capacity.
              </p>
              <div className="btn-row mt-32">
                <Button to="/modules/admin" variant="outline" iconRight="bi-arrow-right">
                  Meet the admin module
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="The dashboard is only half the story"
              text="The admin module page covers the full job: access rules, company separation and the complete workflow."
              actions={[
                { to: "/modules/admin", label: "Open admin module", icon: "bi-buildings" },
                { to: "/gallery", label: "Real dashboard photos", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
