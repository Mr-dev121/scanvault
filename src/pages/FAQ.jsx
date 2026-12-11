import { useState } from "react";
import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

/* ------------------------------------------------------------------
   FAQ PAGE
   All questions and answers are stored in this file.
------------------------------------------------------------------- */

const faqs = [
  {
    question: "What is ScanVault?",
    answer:
      "ScanVault is a document scanning and management system. It has two parts: a Flutter mobile app for capturing and uploading documents, and a Laravel Filament web portal for managing them. It is built for teams that need folder-based storage with clear role separation.",
  },
  {
    question: "What problem does ScanVault solve?",
    answer:
      "Field teams often keep paper documents and photos on personal phones. That leaves no central record, no folder structure and no control over who can see what. ScanVault stores those captures in one organised vault and limits access by role and company.",
  },
  {
    question: "What does document scanning mean here?",
    answer:
      "Scanning means using the mobile camera to capture a document, checking the image or PDF, and saving it into a chosen folder. The saved file becomes a document record that can be previewed, downloaded or shared from the app.",
  },
  {
    question: "What is the User Module?",
    answer:
      "The User Module is the mobile app experience. A user signs in, opens their allowed folders, scans or uploads documents, searches their own library and manages their profile. Users cannot open admin or manager screens.",
  },
  {
    question: "What is the Manager Module?",
    answer:
      "The Manager Module is a portal workspace for team leads. A manager creates accounts for field staff within an assigned limit, then reviews the documents those users upload. Managers only see their own team, not other managers' teams.",
  },
  {
    question: "What is the Admin Module?",
    answer:
      "The Admin Module is the top level of the portal. A company admin creates managers, sets limits, assigns users to companies and reviews every document inside that company. The admin cannot enter another company's data.",
  },
  {
    question: "Which technologies are used?",
    answer:
      "The mobile app uses Flutter for Android. The portal and API use Laravel with Filament, MySQL for data, Sanctum for token login and Laravel storage for files. This showcase website is a separate React, Vite and Bootstrap 5 project.",
  },
  {
    question: "How does the system work end to end?",
    answer:
      "An admin creates a manager with a user limit. The manager creates user accounts. A user signs into the mobile app, captures documents into folders and uploads them. The manager and admin portals then read the same data through role-scoped queries.",
  },
  {
    question: "Is the mobile application available for download?",
    answer:
      "The Flutter app is a working internal build, not a store release. The screenshots on this website are real captures from the app and portal. No store link is claimed because none exists.",
  },
  {
    question: "How is this website deployed?",
    answer:
      "The showcase is a static React build deployed to Netlify with an SPA redirect, so every route works on refresh. The Laravel portal needs PHP hosting, MySQL and file storage. Netlify cannot run it, so the two deployments are kept separate.",
  },
  {
    question: "Are the dashboard numbers on this website real?",
    answer:
      "The marketing figures come from the ScanVault product brief. The interactive demos use sample data and say so clearly. The screenshots in the gallery are real captures from the actual portal and app.",
  },
  {
    question: "Does the contact form send an email?",
    answer:
      "No. This is a static website with no backend mail service. The form checks your input and stores a demo message in your own browser using localStorage. It then tells you clearly that nothing was sent to a server. You can clear the stored messages at any time.",
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState([0]);

  const toggleItem = (index) => {
    setOpenItems((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  const allOpen = openItems.length === faqs.length;

  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Straight answers about ScanVault"
        text="What the system does, how the roles differ, which tools are used, and which parts of this website are only demonstrations."
        breadcrumb={[{ label: "FAQ" }]}
        note={`${faqs.length} questions · open any one for the full answer`}
      />

      <section className="section">
        <div className="container-vault">
          <div className="split split--wide-right split--start">
            <Reveal>
              <SectionTitle
                eyebrow="Before you ask"
                title="Read this if you only have one minute"
                text="ScanVault is a document scanning system, not a photo gallery with a login screen. It has three role boundaries, a folder hierarchy and enforced capacity limits."
              />
              <p>
                This website is the presentation layer. It explains the product, shows real
                screenshots of the app and portal, and rebuilds a few key screens as interactive
                demos.
              </p>
              <div className="demo-note">
                <i className="bi bi-info-circle" aria-hidden="true" />
                <p>
                  No live scanning, production login, cloud upload or email delivery happens on this
                  domain. Anything interactive here runs only in your browser.
                </p>
              </div>
              <div className="btn-row mt-32">
                <Button to="/contact" icon="bi-chat-dots">Ask something else</Button>
                <Button to="/about" variant="outline" iconRight="bi-arrow-right">
                  Project background
                </Button>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div
                className="d-flex justify-content-between align-items-center mb-3"
                style={{ gap: "12px", flexWrap: "wrap" }}
              >
                <h2 style={{ fontSize: "1.2rem", marginBottom: 0 }}>All questions</h2>
                <button
                  type="button"
                  className="filter-btn"
                  onClick={() => setOpenItems(allOpen ? [] : faqs.map((_, index) => index))}
                  aria-pressed={allOpen}
                >
                  {allOpen ? "Collapse all" : "Expand all"}
                </button>
              </div>

              <div className="faq-list">
                {faqs.map((item, index) => {
                  const isOpen = openItems.includes(index);
                  return (
                    <div key={item.question} className={`accordion-vault ${isOpen ? "is-open" : ""}`}>
                      <h3 style={{ margin: 0 }}>
                        <button
                          type="button"
                          id={`faq-trigger-${index}`}
                          className="accordion-trigger"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => toggleItem(index)}
                        >
                          <span>
                            <span
                              style={{
                                color: "var(--teal)",
                                fontSize: "0.78rem",
                                display: "block",
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                              }}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {item.question}
                          </span>
                          <span className="accordion-trigger__sign" aria-hidden="true">
                            <i className="bi bi-chevron-down" />
                          </span>
                        </button>
                      </h3>
                      <div
                        className="accordion-panel"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        inert={!isOpen}
                      >
                        <div className="accordion-panel__inner">
                          <div className="accordion-panel__content">
                            <p>{item.answer}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Still have a question for the team?"
              text="Send a demo message from the contact page, or open the documentation files included with the project."
              actions={[
                { to: "/contact", label: "Contact the team", icon: "bi-envelope" },
                { to: "/gallery", label: "See the screenshots", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
