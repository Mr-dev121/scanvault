import { useEffect, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import Button from "../components/Button.jsx";

/* ------------------------------------------------------------------
   CONTACT PAGE
   The demo inbox helpers live here because only this page uses them.
------------------------------------------------------------------- */

const MESSAGE_KEY = "scan-vault-demo-messages";

function readDemoMessages() {
  try {
    const stored = window.localStorage.getItem(MESSAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveDemoMessage(message) {
  try {
    const messages = readDemoMessages();
    const next = [{ ...message, savedAt: new Date().toISOString() }, ...messages].slice(0, 5);
    window.localStorage.setItem(MESSAGE_KEY, JSON.stringify(next));
    return next;
  } catch (error) {
    return null;
  }
}

function clearDemoMessages() {
  try {
    window.localStorage.removeItem(MESSAGE_KEY);
  } catch (error) {
    /* Storage can be blocked by browser privacy settings. */
  }
}

function formatSavedDate(isoDate) {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const emptyForm = { name: "", email: "", subject: "General enquiry", message: "" };

const subjects = [
  "General enquiry",
  "Documentation question",
  "Module question",
  "Website feedback",
];

function validate(form) {
  const errors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address, for example name@example.com.";
  }

  if (!form.subject) {
    errors.subject = "Please choose a subject.";
  }

  if (form.message.trim().length < 20) {
    errors.message = "Please write at least 20 characters so the team can respond usefully.";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [messages, setMessages] = useState([]);
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    const stored = readDemoMessages();
    setMessages(stored);

    try {
      const probe = "__scan_vault_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
    } catch (error) {
      setStorageAvailable(false);
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({
        type: "error",
        text: "The form was not submitted. Please fix the highlighted fields and try again.",
      });
      return;
    }

    const saved = saveDemoMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
    });

    if (saved) {
      setMessages(saved);
      setStatus({
        type: "success",
        text: `Thanks, ${form.name.trim()}. This is a demonstration form with no backend: nothing was emailed to anyone. Your message was saved in this browser's localStorage only.`,
      });
      setForm(emptyForm);
      setErrors({});
    } else {
      setStatus({
        type: "error",
        text: "Your browser blocked local storage, so the demonstration message could not be saved. Nothing was sent.",
      });
    }
  };

  const handleClear = () => {
    clearDemoMessages();
    setMessages([]);
    setStatus(null);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the team behind ScanVault"
        text="Questions about ScanVault, the role modules or the documentation? Use the demonstration form below or review the project references."
        breadcrumb={[{ label: "Contact" }]}
        note="Demo form · no backend, no email delivery"
      />

      <section className="section">
        <div className="container-vault">
          <div className="grid-2" style={{ alignItems: "start" }}>
            <Reveal>
              <div className="panel">
                <SectionTitle
                  eyebrow="Project enquiry"
                  title="Send a message"
                  text="Fields marked with an asterisk are required. Validation runs entirely in your browser."
                />

                <div className="form-vault">
                  {status && (
                    <div
                      className={`form-status ${status.type === "success" ? "form-status--success" : "form-status--error"}`}
                      role="status"
                    >
                      <i
                        className={`bi ${status.type === "success" ? "bi-check-circle" : "bi-exclamation-triangle"}`}
                        aria-hidden="true"
                      />
                      <p>{status.text}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="name">Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className={`form-control ${errors.name ? "is-invalid" : ""}`}
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          autoComplete="name"
                        />
                        {errors.name && (
                          <span className="field-error" id="name-error">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="email">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className={`form-control ${errors.email ? "is-invalid" : ""}`}
                          value={form.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          autoComplete="email"
                        />
                        {errors.email && (
                          <span className="field-error" id="email-error">
                            {errors.email}
                          </span>
                        )}
                      </div>

                      <div className="col-12">
                        <label htmlFor="subject">Subject *</label>
                        <select
                          id="subject"
                          name="subject"
                          className={`form-select ${errors.subject ? "is-invalid" : ""}`}
                          value={form.subject}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.subject)}
                        >
                          {subjects.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                        {errors.subject && <span className="field-error">{errors.subject}</span>}
                      </div>

                      <div className="col-12">
                        <label htmlFor="message">Message *</label>
                        <textarea
                          id="message"
                          name="message"
                          rows="5"
                          className={`form-control ${errors.message ? "is-invalid" : ""}`}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us what you would like to know…"
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "message-error" : undefined}
                        />
                        {errors.message && (
                          <span className="field-error" id="message-error">
                            {errors.message}
                          </span>
                        )}
                        <span className="text-muted-vault" style={{ fontSize: "0.75rem" }}>
                          {form.message.trim().length} characters · minimum 20
                        </span>
                      </div>
                    </div>

                    <div className="btn-row" style={{ marginTop: "22px" }}>
                      <Button type="submit" icon="bi-send">
                        Save demonstration message
                      </Button>
                      <span className="text-muted-vault" style={{ fontSize: "0.78rem" }}>
                        No data leaves this browser.
                      </span>
                    </div>
                  </form>
                </div>

                <div className="demo-note" style={{ marginTop: "26px" }}>
                  <i className="bi bi-shield-exclamation" aria-hidden="true" />
                  <p>
                    <strong>Honest limitation:</strong> this static React site has no server, mail
                    service or database. The form validates input and stores a demo copy in
                    localStorage. It is not a working contact channel.
                  </p>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal delay={80}>
                <div className="panel" style={{ marginBottom: "24px" }}>
                  <SectionTitle eyebrow="Direct information" title="Where the project lives" />
                  <div className="contact-info-item">
                    <i className="bi bi-envelope" aria-hidden="true" />
                    <div>
                      <strong>Email</strong>
                      <a href="mailto:info@Techstrota.com">info@Techstrota.com</a>
                      <span style={{ display: "block" }}>
                        For project, documentation and module questions.
                      </span>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <i className="bi bi-folder2-open" aria-hidden="true" />
                    <div>
                      <strong>Documentation</strong>
                      <span>
                        Master documentation, HTML manual and workflow PDF are inside the{" "}
                        <code>docs/</code> folder of the project repository.
                      </span>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <i className="bi bi-clock-history" aria-hidden="true" />
                    <div>
                      <strong>Response window</strong>
                      <span>Use the subject “Documentation question” for project enquiries.</span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="panel panel--flat">
                  <div className="d-flex justify-content-between align-items-center" style={{ gap: "10px" }}>
                    <h3 style={{ fontSize: "1rem", marginBottom: 0 }}>
                      Demo inbox{" "}
                      <span className="badge-soft" style={{ marginLeft: "6px" }}>
                        localStorage
                      </span>
                    </h3>
                    {messages.length > 0 && (
                      <button type="button" className="filter-btn" onClick={handleClear}>
                        Clear
                      </button>
                    )}
                  </div>

                  {!storageAvailable && (
                    <p className="text-muted-vault" style={{ fontSize: "0.82rem", marginTop: "12px" }}>
                      Local storage is blocked in this browser, so demo messages cannot be shown.
                    </p>
                  )}

                  {storageAvailable && messages.length === 0 && (
                    <p className="text-muted-vault" style={{ fontSize: "0.82rem", marginTop: "12px", marginBottom: 0 }}>
                      No demonstration messages stored yet. Submit the form to see one appear here.
                    </p>
                  )}

                  {messages.length > 0 && (
                    <ul className="saved-messages list-unstyled" style={{ marginTop: "12px", marginBottom: 0 }}>
                      {messages.map((item) => (
                        <li key={`${item.email}-${item.savedAt}`}>
                          <strong style={{ fontSize: "0.82rem" }}>{item.subject}</strong>
                          <span style={{ display: "block" }}>
                            {item.name} · {item.email}
                          </span>
                          <span style={{ display: "block", color: "var(--muted)" }}>
                            Saved {formatSavedDate(item.savedAt)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Before you write"
              title="Three questions we get most often"
              text="If your question is about scope or honesty of the demo, the FAQ already answers it."
              center
            />
          </Reveal>
          <div className="grid-3">
            {[
              {
                icon: "bi-download",
                title: "Is the app downloadable?",
                text: "No store release exists. The screenshots are from the working build.",
              },
              {
                icon: "bi-database",
                title: "Is my message stored online?",
                text: "No. It stays in your browser and can be cleared at any time.",
              },
              {
                icon: "bi-code-slash",
                title: "Can I run the site locally?",
                text: "Yes — npm install, then npm run dev. See the README for details.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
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
          <div className="center mt-44">
            <Button to="/faq" variant="outline" iconRight="bi-arrow-right">
              Read all FAQs
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
