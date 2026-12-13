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
      "ScanVault helps teams get rid of paper chaos. You scan documents with your phone, save them in neat folders, and your manager and admin can check them in one safe place online.",
  },
  {
    question: "What problem does ScanVault solve?",
    answer:
      "Paper documents usually end up as messy photos on personal phones — 'IMG_2041' with no folder, no owner and no control over who sees them. When someone leaves, their files leave too. ScanVault puts every scan in one organised place, with clear folders and clear access.",
  },
  {
    question: "What does document scanning mean here?",
    answer:
      "Point your phone camera at a paper document, take the photo, check it looks clear, and save it into a folder. That's it — the paper is now a safe digital file you can search, download and share.",
  },
  {
    question: "What is the User Module?",
    answer:
      "This is the phone app. A user signs in, opens their folders, scans or uploads documents, searches their own files and updates their profile. Users never see admin screens.",
  },
  {
    question: "What is the Manager Module?",
    answer:
      "This is the team lead's online workspace. A manager creates accounts for their team (up to their limit) and checks the documents their team uploads. Managers only ever see their own team.",
  },
  {
    question: "What is the Admin Module?",
    answer:
      "This is the top level — the company boss's workspace. The admin creates managers, sets limits, adds users to the company and can check every document. They still cannot see other companies.",
  },
  {
    question: "Which technologies are used?",
    answer:
      "The phone app is built with Flutter (for Android). The online dashboards use Laravel, with MySQL for data and safe sign-in tokens. This website is built separately with React.",
  },
  {
    question: "How does the system work end to end?",
    answer:
      "Simple chain: the admin adds a manager and sets a limit → the manager adds team users → a user scans documents into folders on their phone → everything uploads to the vault → manager and admin see the files in their dashboards, each only their own.",
  },
  {
    question: "Is the mobile app available on Google Play?",
    answer:
      "Yes! ScanVault is live on Google Play for Android. Search 'ScanVault' by Techstrota, or tap the Google Play button on this site. Sign in with the account your manager gave you. All screenshots here are real photos of the app.",
  },
  {
    question: "Are the dashboard numbers on this website real?",
    answer:
      "The big numbers on this site come from the ScanVault product plan. Anything you can click and try (like the limit demo) uses sample data and says so. Every product photo is a real screenshot of the app or dashboard.",
  },
  {
    question: "Does the contact form send an email?",
    answer:
      "Yes — when the server is running. Your message lands in the team inbox, and you get a confirmation email. If the server is down, the page tells you right away so nothing gets lost silently.",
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
        eyebrow="Questions"
        title="Quick answers, no jargon"
        text="What ScanVault does, how the 3 roles differ, and what's real vs demo on this site — in plain words."
        breadcrumb={[{ label: "FAQ" }]}
      />

      <section className="section">
        <div className="container-vault">
          <div className="split split--wide-right split--start">
            <Reveal>
              <SectionTitle
                eyebrow="In a hurry?"
                title="The 1-minute version"
                text="Scan on phone → neat folders → manager checks → admin controls. Three access levels, one safe vault."
              />
              <p>
                This website is the tour guide: it explains the product, shows real screenshots,
                and lets you try a few fun demos. The real app and dashboards live at
                techstrota.cloud.
              </p>
              <div className="demo-note">
                <i className="bi bi-info-circle" aria-hidden="true" />
                <p>
                  Heads-up: this website doesn't scan documents or log you in. It shows real
                  screenshots and simple demos that run in your browser. The contact form is the
                  only thing that talks to a server.
                </p>
              </div>
              <div className="btn-row mt-32">
                <Button to="/contact" icon="bi-chat-dots">Ask a question</Button>
                <Button to="/about" variant="outline" iconRight="bi-arrow-right">
                  Read our story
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
              title="Still curious?"
              text="Send us a quick message — or browse real screenshots in the gallery while you're here."
              actions={[
                { to: "/contact", label: "Message us", icon: "bi-envelope" },
                { to: "/gallery", label: "See the gallery", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
