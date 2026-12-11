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
      "ScanVault is a document scanning system. Field staff scan documents with a mobile app, and managers and admins manage them in a web portal.",
  },
  {
    question: "What problem does ScanVault solve?",
    answer:
      "Paper documents often end up on personal phones with no order. ScanVault keeps every scan in one organised vault, with clear access by role and company.",
  },
  {
    question: "What does document scanning mean here?",
    answer:
      "Using the phone camera to capture a document, check the image or PDF, and save it into a chosen folder.",
  },
  {
    question: "What is the User Module?",
    answer:
      "The mobile app. A user signs in, opens their folders, scans or uploads documents, searches their own files and edits their profile.",
  },
  {
    question: "What is the Manager Module?",
    answer:
      "The manager workspace in the portal. A manager creates user accounts within their limit and reviews the documents their team uploads.",
  },
  {
    question: "What is the Admin Module?",
    answer:
      "The top level of the portal. An admin creates managers, sets limits and reviews every document inside the company.",
  },
  {
    question: "Which technologies are used?",
    answer:
      "Flutter for the Android app. Laravel with Filament, MySQL, Sanctum and Laravel storage for the portal and API. React and Vite for this website.",
  },
  {
    question: "How does the system work end to end?",
    answer:
      "An admin creates a manager, the manager creates users, a user uploads documents from the app, and the portal shows them to the right people.",
  },
  {
    question: "Is the mobile app available on Google Play?",
    answer:
      "Yes. ScanVault is live on Google Play for Android. Search for ScanVault by Techstrota, or open play.google.com/store/apps/details?id=com.techstrota.scanvault.business on your phone. Sign in with the account your manager gives you.",
  },
  {
    question: "Are the dashboard numbers on this website real?",
    answer:
      "The headline figures come from the product brief. The interactive demos use sample data and say so clearly. Every product image is a real screenshot.",
  },
  {
    question: "Does the contact form send an email?",
    answer:
      "No. Messages are saved in the portal under Messages, not sent by email.",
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
                { to: "/gallery", label: "Open the gallery", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
