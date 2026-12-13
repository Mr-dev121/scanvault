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
      "ScanVault helps teams get rid of paper mess. You scan documents with your phone, and they are saved safely in one place online. Your manager and admin can view them anytime from the web portal.",
  },
  {
    question: "What problem does ScanVault solve?",
    answer:
      "Normally, paper documents turn into messy photos on personal phones — like 'IMG_2041' with no folder, no name, and no control over who sees them. If someone leaves the team, their files are lost too. ScanVault keeps every scan in one organised place, so the right people can always find them.",
  },
  {
    question: "Where are my documents stored?",
    answer:
      "All documents are stored safely on ScanVault's secure cloud — not just on your phone. Even if you lose or change your phone, your documents stay safe and can be opened from the web portal anytime.",
  },
  {
    question: "How do I scan a document?",
    answer:
      "Open the app, point your phone camera at the paper, take a photo, check it looks clear, and save it into a folder. That's it — your paper is now a safe digital file that you can search, download, and share.",
  },
  {
    question: "Who can see my documents?",
    answer:
      "Only the right people. A user sees their own files. A manager sees only their own team's files. The admin sees all files of their company — but never another company's files. Every company stays private.",
  },
  {
    question: "Can my manager and admin view documents from a computer?",
    answer:
      "Yes. That is what the web portal is for. Users scan documents on the mobile app, and managers and admin simply log in from any browser on a computer to view, search, and check all saved documents. No app needed.",
  },
  {
    question: "What is the difference between User, Manager, and Admin?",
    answer: [
      "User — works on the mobile app. Scans and uploads documents into folders.",
      "Manager — works on the web portal. Creates team accounts and checks the team's documents.",
      "Admin — works on the web portal. Creates managers, sets user limits, and can view every document in the company.",
    ],
  },
  {
    question: "How does ScanVault work, step by step?",
    answer:
      "It's a simple chain: the admin adds a manager and sets a limit → the manager adds team users → a user scans documents into folders on the phone → everything is stored in ScanVault → the manager and admin open their web portals and view the files, each seeing only their own.",
  },
  {
    question: "Is the ScanVault app available on Google Play?",
    answer:
      "Yes! ScanVault is live on Google Play right now. Just search 'ScanVault' by Techstrota on the Play Store, or tap the Google Play button on this website to install it. Then sign in with the account your manager gave you.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Yes. Your documents are stored securely, and only people with permission can see them. Your sign-in is protected with a secure token, and each company's data stays fully private.",
  },
  {
    question: "How do I get started or contact support?",
    answer:
      "Getting started is easy — your manager or admin creates your account, you install the app from Google Play, and sign in. If you need help, use the contact form on this website or email us at info@techstrota.com.",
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
                title="Most Asked questions"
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
                            {Array.isArray(item.answer) ? (
                              <ul
                                style={{
                                  margin: 0,
                                  paddingLeft: "1.15rem",
                                  display: "grid",
                                  gap: "0.45rem",
                                }}
                              >
                                {item.answer.map((line) => (
                                  <li key={line}>{line}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>{item.answer}</p>
                            )}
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
