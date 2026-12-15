import { useEffect, useRef, useState } from "react";
import { sendContactMessage } from "../services/api.js";
import "./Contact.css";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import Button from "../components/Button.jsx";

/* ------------------------------------------------------------------
   CONTACT PAGE
   Messages are posted to backend/api/contact.php and stored in database,
   so they show up under "Contact" in the PHP admin panel. The request
   lives in src/services/api.js: sendContactMessage().
------------------------------------------------------------------- */

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  subject: "General question",
  message: "",
  website: "",
};

const subjects = [
  "General question",
  "Question about ScanVault",
  "Question about a module",
  "Website feedback",
];

function validate(form) {
  const errors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email, like name@example.com.";
  }

  if (!form.subject) {
    errors.subject = "Please pick a subject.";
  }

  if (form.message.trim().length < 20) {
    errors.message = "Please write a little more (at least 20 characters).";
  }

  return errors;
}

function formatReceiptDate(value) {
  if (!value) {
    return "Just now";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const thanksRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!showThanks) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const previouslyFocusedElement = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowThanks(false);
        setReceipt(null);
        return;
      }

      if (event.key === "Tab") {
        const buttons = thanksRef.current?.querySelectorAll("button:not(:disabled)");
        const firstButton = buttons?.[0];
        const lastButton = buttons?.[buttons.length - 1];

        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton?.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const timer = window.setTimeout(() => {
      setShowThanks(false);
      setReceipt(null);
    }, 8000);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocusedElement?.focus();
    };
  }, [showThanks]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields and try again.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const result = await sendContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: form.subject,
        message: form.message.trim(),
        website: form.website,
      });

      setForm(emptyForm);
      setErrors({});
      setStatus(null);
      setReceipt(result?.submission || null);
      setShowThanks(true);
    } catch (error) {
      if (error?.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setErrors(error.fieldErrors);
        setStatus({
          type: "error",
          text: error.message || "Couldn't send your message. Please try again in a moment.",
        });
        return;
      }

      setStatus({
        type: "error",
        text: "Couldn't reach the server. Please try again in a moment — or email info@techstrota.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const receiptFirstName = receipt?.name ? receipt.name.trim().split(/\s+/)[0] : "";

  return (
    <>
      <PageHero
        className="page-hero--contact"
        eyebrow="Contact"
        title="Talk to the ScanVault team"
        text="Send your question, request a product walkthrough or speak with our team about ScanVault."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="section contact-page">
        <div className="container-vault">
          <div className="split split--start contact-page__grid">
            {/* ---- Message form ---- */}
            <Reveal variant="right" delay={90}>
              <div className="contact-form-wrap">
                <div className="panel">
                <SectionTitle
                  eyebrow="Write to us"
                  title="Send a message"
                  text="Complete the form below and our team will respond by email."
                  center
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
                          placeholder="Your name"
                          maxLength="120"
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
                          maxLength="180"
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

                      <div className="col-md-6">
                        <label htmlFor="phone">Phone (optional)</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 90000 00000"
                          maxLength="40"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                          autoComplete="tel"
                        />
                        {errors.phone && (
                          <span className="field-error" id="phone-error">
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div className="col-md-6">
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
                          placeholder="Tell us what you'd like to know…"
                          maxLength="5000"
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? "message-error" : undefined}
                        />
                        {errors.message && (
                          <span className="field-error" id="message-error">
                            {errors.message}
                          </span>
                        )}
                        <span className="text-muted-vault" style={{ fontSize: "0.75rem" }}>
                          {form.message.trim().length} characters · at least 20 needed
                        </span>
                      </div>

                      <div className="col-12" aria-hidden="true" style={{ display: "none" }}>
                        <label htmlFor="website">Website</label>
                        <input
                          type="text"
                          id="website"
                          name="website"
                          value={form.website}
                          onChange={handleChange}
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </div>
                    </div>

                    <div className="btn-row" style={{ marginTop: "22px" }}>
                      <Button type="submit" icon="bi-send" disabled={submitting}>
                        {submitting ? "Sending…" : "Send message"}
                      </Button>
                    </div>
                  </form>
                </div>
                </div>
              </div>
            </Reveal>
            {/* ---- Contact options below the form ---- */}
            <Reveal>
              <div className="contact-reach">
                <SectionTitle
                  eyebrow="Contact details"
                  title="Ways to reach us"
                  text="Prefer to get in touch directly? Choose the contact option that works best for you."
                />
                <p>TechStrota provides software development and digital product support from Vadodara, Gujarat.</p>

                <div className="panel panel--flat contact-details">
                  <a className="contact-detail" href="mailto:info@techstrota.com">
                    <span className="contact-detail__icon" aria-hidden="true">
                      <i className="bi bi-envelope" />
                    </span>
                    <span className="contact-detail__text">
                      <strong>Email us</strong>
                      <span>info@techstrota.com</span>
                    </span>
                  </a>
                  <a className="contact-detail" href="tel:+918128840055">
                    <span className="contact-detail__icon" aria-hidden="true">
                      <i className="bi bi-telephone" />
                    </span>
                    <span className="contact-detail__text">
                      <strong>Call us</strong>
                      <span>+91 81288 40055</span>
                    </span>
                  </a>
                  <div className="contact-detail">
                    <span className="contact-detail__icon" aria-hidden="true">
                      <i className="bi bi-geo-alt" />
                    </span>
                    <span className="contact-detail__text">
                      <strong>Our office</strong>
                      <span>
                        503, Sterling Centre, R C Dutt Road, Alkapuri, Vadodara, Gujarat –
                        390007
                      </span>
                    </span>
                  </div>
                  <div className="contact-detail">
                    <span className="contact-detail__icon" aria-hidden="true">
                      <i className="bi bi-clock" />
                    </span>
                    <span className="contact-detail__text">
                      <strong>Reply time</strong>
                      <span>Usually the same day, always within one working day.</span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {showThanks && (
        <div
          className="contact-success"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          aria-describedby="contact-success-description"
        >
          <div className="contact-success__card" ref={thanksRef}>
            <button
              ref={closeRef}
              type="button"
              className="contact-success__close"
              aria-label="Close confirmation"
              onClick={() => { setShowThanks(false); setReceipt(null); }}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>

            <div className="contact-success__tick" aria-hidden="true">
              <svg viewBox="0 0 52 52" focusable="false">
                <circle className="contact-success__tick-circle" cx="26" cy="26" r="24" />
                <path className="contact-success__tick-check" d="M15 27.5l7 7 15-16" />
              </svg>
            </div>

            <p className="contact-success__eyebrow">Message sent</p>
            <h2 id="contact-success-title">
              Thank you{receiptFirstName ? `, ${receiptFirstName}` : ""}!
            </h2>
            <p className="contact-success__lead" id="contact-success-description">
              Your message is with the ScanVault team. We'll reply to{" "}
              <strong>{receipt?.email || "the email you gave us"}</strong>.
            </p>

            <dl className="contact-success__details">
              <div>
                <dt>Reference</dt>
                <dd>{receipt?.reference || "—"}</dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>{receipt?.name || "—"}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{receipt?.email || "—"}</dd>
              </div>
              {receipt?.phone && (
                <div>
                  <dt>Phone</dt>
                  <dd>{receipt.phone}</dd>
                </div>
              )}
              <div>
                <dt>Subject</dt>
                <dd>{receipt?.subject || "General question"}</dd>
              </div>
              <div>
                <dt>Sent</dt>
                <dd>{formatReceiptDate(receipt?.created_at)}</dd>
              </div>
            </dl>

            <div className="contact-success__actions">
              <Button type="button" icon="bi-check2" onClick={() => { setShowThanks(false); setReceipt(null); }}>
                Done
              </Button>
            </div>
            <div className="contact-success__progress" aria-hidden="true">
              <span />
            </div>
            <p className="contact-success__hint">This popup closes itself in 8 seconds.</p>
          </div>
        </div>
      )}
    </>
  );
}