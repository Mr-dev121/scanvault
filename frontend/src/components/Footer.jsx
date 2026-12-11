import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { publicAsset } from "../utils/helpers.js";

const platformLinks = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/modules", label: "Modules" },
  { to: "/gallery", label: "Gallery" },
];

const moduleLinks = [
  { to: "/modules/user", label: "User Module" },
  { to: "/modules/manager", label: "Manager Module" },
  { to: "/modules/admin", label: "Admin Module" },
  { to: "/features/admin-dashboard", label: "Admin Dashboard" },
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
                <span className="brand__mark">
                  <i
                    className="bi bi-archive"
                    aria-hidden="true"
                    style={{ color: "#67e8f9", fontSize: "1.1rem" }}
                  />
                </span>
                <span className="brand__text">
                  <span className="brand__name">ScanVault</span>
                  <span className="brand__tag">By Techstrota</span>
                </span>
              </Link>
              <p>
                Scan documents with the mobile app, organise them in clear folders, and let
                managers and admins review everything from one secure workspace.
              </p>
              <div className="chip-row" style={{ marginBottom: "16px" }}>
                <span className="chip">
                  <i className="bi bi-phone" aria-hidden="true" /> Flutter app
                </span>
                <span className="chip">
                  <i className="bi bi-columns-gap" aria-hidden="true" /> Web dashboard
                </span>
              </div>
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
                  <a href="mailto:info@Techstrota.com">
                    <i className="bi bi-envelope" aria-hidden="true" /> info@Techstrota.com
                  </a>
                </li>
                <li>
                  <a href="tel:+919033476660">
                    <i className="bi bi-telephone" aria-hidden="true" /> +91 90334 76660
                  </a>
                </li>
                <li>
                  <Link to="/faq">
                    <i className="bi bi-question-circle" aria-hidden="true" /> Read the FAQ
                  </Link>
                </li>
              </ul>
              <nav className="footer-contact__social" aria-label="Techstrota social media">
                <a
                  href="https://www.instagram.com/techstrota/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Techstrota on Instagram"
                >
                  <i className="bi bi-instagram" aria-hidden="true" />
                </a>
                <a
                  href="https://www.facebook.com/people/Tech-Strota/61550062532070/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Techstrota on Facebook"
                >
                  <i className="bi bi-facebook" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/company/techstrota/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Techstrota on LinkedIn"
                >
                  <i className="bi bi-linkedin" aria-hidden="true" />
                </a>
                <a
                  href="https://x.com/techstrota"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Techstrota on X (Twitter)"
                >
                  <i className="bi bi-twitter-x" aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com/@techstrota"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Techstrota on YouTube"
                >
                  <i className="bi bi-youtube" aria-hidden="true" />
                </a>
              </nav>
            </div>
          </div>

          <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-3">
            <p className="mb-0">
              © {new Date().getFullYear()} ScanVault by Techstrota. All rights reserved.
            </p>
            <div className="footer-bottom__meta">
              <div className="footer-bottom__links">
                <a href="mailto:info@Techstrota.com">info@Techstrota.com</a>
              </div>
            </div>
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
