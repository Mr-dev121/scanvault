import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { publicAsset } from "../utils/helpers.js";
import { WHATSAPP_LINK } from "./WhatsAppFloat.jsx";

const platformLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/features", label: "Features" },
  { to: "/modules", label: "Modules" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const moduleLinks = [
  { to: "/modules/user", label: "User Module" },
  { to: "/modules/manager", label: "Manager Module" },
  { to: "/modules/admin", label: "Admin Module" },
  { to: "/features/admin-dashboard", label: "Admin Dashboard" },
];

/* Footer social logos: the original brand marks (Simple Icons paths),
   drawn as inline SVG with no background, border or tile behind them —
   the logo itself sits directly on the footer. Keep these URLs in step
   with SOCIAL_PROFILES in src/seo/pages.js. WhatsApp reuses WHATSAPP_LINK
   (wa.me/918128840055) from the floating button so both open the same chat.
   Brand colours live in components.css (.social-link--* rules); Instagram
   alone uses its official gradient (see the <defs> in the footer below). */
const socialLinks = [
  {
    href: "https://www.instagram.com/techstrota/",
    className: "social-link--instagram",
    title: "Instagram",
    label: "Techstrota on Instagram",
    gradient: true,
    path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  },
  {
    href: "https://www.facebook.com/people/Tech-Strota/61550062532070/",
    className: "social-link--facebook",
    title: "Facebook",
    label: "Techstrota on Facebook",
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  },
  {
    href: "https://www.linkedin.com/company/techstrota/",
    className: "social-link--linkedin",
    title: "LinkedIn",
    label: "Techstrota on LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    href: "https://x.com/techstrota",
    className: "social-link--x",
    title: "X (Twitter)",
    label: "Techstrota on X (Twitter)",
    path: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  },
  {
    href: "https://www.youtube.com/@techstrota",
    className: "social-link--youtube",
    title: "YouTube",
    label: "Techstrota on YouTube",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    href: WHATSAPP_LINK,
    className: "social-link--whatsapp",
    title: "WhatsApp",
    label: "Chat with Techstrota on WhatsApp",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <div className="container-vault">
          {/* Bootstrap grid: the footer is the main place we use Bootstrap's row/col layout. */}
          <div className="row g-4 pb-5">
            <div className="col-12 col-lg-4 footer-brand">
              <Link to="/" className="brand" aria-label="ScanVault home">
                <img
                  className="brand__logo footer__logo"
                  src={publicAsset("/uploads/scan-vault-logo.png")}
                  alt="ScanVault — Smart document vault"
                  width="1515"
                  height="490"
                />
              </Link>
              <p>
                ScanVault brings mobile document capture, organised folders and role-based
                review into one secure workspace for every company team.
              </p>
              {/* Social logos sit above the Google Play badge. Original brand
                  marks only — no background, border or tile behind them. */}
              <nav className="footer-brand__social" aria-label="Techstrota social media">
                {/* Instagram's official gradient, referenced by url() below. */}
                <svg width="0" height="0" aria-hidden="true" focusable="false">
                  <defs>
                    <linearGradient id="footer-social-instagram" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#feda75" />
                      <stop offset="35%" stopColor="#fa7e1e" />
                      <stop offset="60%" stopColor="#d62976" />
                      <stop offset="85%" stopColor="#962fbf" />
                      <stop offset="100%" stopColor="#4f5bd5" />
                    </linearGradient>
                  </defs>
                </svg>
                {socialLinks.map((social) => (
                  <a
                    key={social.title}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-link ${social.className}`}
                    title={social.title}
                    aria-label={social.label}
                  >
                    <svg
                      className="social-link__logo"
                      viewBox="0 0 24 24"
                      width="26"
                      height="26"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d={social.path}
                        fill={social.gradient ? "url(#footer-social-instagram)" : "currentColor"}
                      />
                    </svg>
                  </a>
                ))}
              </nav>
              <a
                href="https://play.google.com/store/apps/details?id=com.techstrota.scanvault.business"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-play-badge"
                aria-label="Get ScanVault on Google Play"
              >
                <img
                  src={publicAsset("/uploads/google-play-badge.png")}
                  alt="Get it on Google Play"
                  width="564"
                  height="168"
                  loading="lazy"
                />
              </a>
            </div>

            <div className="col-6 col-lg-2 footer-col">
              <h4>Platform</h4>
              <ul className="list-unstyled mb-0">
                {platformLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-6 col-lg-3 footer-col">
              <h4>Modules</h4>
              <ul className="list-unstyled mb-0">
                {moduleLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-12 col-lg-3 footer-col">
              <h4>Contact</h4>
              <ul className="list-unstyled mb-0">
                <li>
                  <a href="mailto:info@techstrota.com">
                    <i className="bi bi-envelope" aria-hidden="true" /> info@techstrota.com
                  </a>
                </li>
                <li>
                  <a href="tel:+918128840055">
                    <i className="bi bi-telephone" aria-hidden="true" /> +91 81288 40055
                  </a>
                </li>
                <li>
                  <Link to="/faq">
                    <i className="bi bi-question-circle" aria-hidden="true" /> Quick answers (FAQ)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <a
              href="https://techstrota.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-bottom__website"
            >
              Official website: techstrota.com
            </a>
            <p className="mb-0 footer-bottom__center">
              © {new Date().getFullYear()} ScanVault by <a href="https://techstrota.com" target="_blank" rel="noopener noreferrer">Techstrota</a>. All rights reserved.
            </p>
            <a href="mailto:info@techstrota.com" className="footer-bottom__email">
              Email: info@techstrota.com
            </a>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="bi bi-arrow-up" aria-hidden="true" />
      </button>
    </>
  );
}
