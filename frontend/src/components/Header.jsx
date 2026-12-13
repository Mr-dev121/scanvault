import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./Button.jsx";
import { publicAsset } from "../utils/helpers.js";

const navLinks = [
  { to: "/", label: "Home" },
  {
    to: "/features",
    label: "Features",
    menuLabel: "Main features",
    menu: [
      {
        to: "/features/mobile-app",
        icon: "bi-phone",
        label: "Phone app",
        text: "Scan, folders, search and upload",
      },
      {
        to: "/features/admin-dashboard",
        icon: "bi-speedometer2",
        label: "Admin dashboard",
        text: "Totals, limits and controls",
      },
    ],
    menuFoot: { to: "/features", label: "View all features" },
  },
  {
    to: "/modules",
    label: "Modules",
    menuLabel: "Team levels",
    menu: [
      {
        to: "/modules/user",
        icon: "bi-person-badge",
        label: "User module",
        text: "Level 3 · the phone app",
      },
      {
        to: "/modules/manager",
        icon: "bi-people",
        label: "Manager module",
        text: "Level 2 · team files and limits",
      },
      {
        to: "/modules/admin",
        icon: "bi-buildings",
        label: "Admin module",
        text: "Level 1 · whole company control",
      },
    ],
    menuFoot: { to: "/modules", label: "View all modules" },
  },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

const mobileIcons = {
  "/": "bi-house-door",
  "/features": "bi-grid-1x2",
  "/modules": "bi-layers",
  "/about": "bi-info-circle",
  "/gallery": "bi-images",
  "/faq": "bi-question-circle",
  "/contact": "bi-envelope",
};

const mobileMeta = {
  "/": "Start here",
  "/features": "What ScanVault can do",
  "/modules": "User · Manager · Admin",
  "/about": "Our story",
  "/gallery": "Real app photos",
  "/faq": "Quick answers",
  "/contact": "Talk to us",
};

const mobileMenu = navLinks.map((link) => ({
  to: link.to,
  label: link.label,
  icon: mobileIcons[link.to],
  meta: mobileMeta[link.to],
  children: link.menu,
  allLabel: link.menuFoot?.label,
}));

const matchesPath = (pathname, to) =>
  to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openGroup, setOpenGroup] = useState(null);
  const toggleRef = useRef(null);
  const mobileNavRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      mobileNavRef.current?.querySelector(".mobile-nav__link")?.focus({ preventScroll: true });
    } else {
      setOpenGroup(null);
    }
  }, [menuOpen]);

  // Open on hover, focus, or keyboard, and close as soon as the pointer leaves.
  const showDropdown = (label) => setOpenDropdown(label);
  const closeDropdown = () => setOpenDropdown(null);

  // Close the dropdown when clicking anywhere outside the nav item.
  useEffect(() => {
    if (!openDropdown) return undefined;

    const onPointerDown = (event) => {
      if (!event.target.closest(".nav-item--menu")) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openDropdown]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (menuOpen) toggleRef.current?.focus();
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (to) => matchesPath(pathname, to);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-vault header-inner">
          <Link to="/" className="brand" aria-label="ScanVault home">
            <img
              className="brand__logo"
              src={publicAsset("/uploads/scan-vault-logo.png")}
              alt="ScanVault — Smart document vault"
            />
          </Link>

          <nav aria-label="Primary">
            <ul className="nav-vault">
              {navLinks.map((link) => {
                const dropdownOpen = openDropdown === link.label;

                return (
                  <li
                    key={link.to}
                    className={`nav-item ${link.menu ? "nav-item--menu" : ""} ${
                      dropdownOpen ? "is-open" : ""
                    }`}
                    onMouseEnter={() => link.menu && showDropdown(link.label)}
                    onMouseLeave={() => link.menu && closeDropdown()}
                    onFocus={(event) => {
                      if (link.menu && event.target.matches(":focus-visible")) {
                        showDropdown(link.label);
                      }
                    }}
                    onBlur={(event) => {
                      if (link.menu && !event.currentTarget.contains(event.relatedTarget)) {
                        closeDropdown();
                      }
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      className={isActive(link.to) ? "active" : ""}
                      aria-haspopup={link.menu ? "true" : undefined}
                      aria-expanded={link.menu ? dropdownOpen : undefined}
                      onClick={closeDropdown}
                    >
                      {link.label}
                      {link.menu && (
                        <i className="bi bi-chevron-down nav-chevron" aria-hidden="true" />
                      )}
                    </NavLink>

                    {link.menu && (
                      <div className="nav-menu">
                        <span className="nav-menu__label">{link.menuLabel}</span>
                        <ul className="nav-menu__list">
                          {link.menu.map((item) => (
                            <li key={item.to}>
                              <Link
                                to={item.to}
                                className={`nav-menu__link ${
                                  pathname === item.to ? "is-current" : ""
                                }`}
                                onClick={closeDropdown}
                              >
                                <span className="nav-menu__icon">
                                  <i className={`bi ${item.icon}`} aria-hidden="true" />
                                </span>
                                <span className="nav-menu__text">
                                  <strong>{item.label}</strong>
                                  <small>{item.text}</small>
                                </span>
                                <i
                                  className="bi bi-arrow-right nav-menu__arrow"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to={link.menuFoot.to}
                          className="nav-menu__foot"
                          onClick={closeDropdown}
                        >
                          {link.menuFoot.label}
                          <i className="bi bi-arrow-up-right" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <Button to="/contact" size="sm" icon="bi-arrow-up-right" className="header-cta">
              Get started
            </Button>
            <button
              type="button"
              ref={toggleRef}
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav-scrim ${menuOpen ? "is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <div
        id="mobile-navigation"
        ref={mobileNavRef}
        className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-nav__inner">
          <div className="mobile-nav__scroll">
            <nav aria-label="Mobile">
              <ul className="mobile-nav__list">
                {mobileMenu.map((entry) => {
                  const groupOpen = openGroup === entry.to;

                  if (!entry.children) {
                    return (
                      <li key={entry.to} className="mobile-nav__item">
                        <Link
                          to={entry.to}
                          className={`mobile-nav__link ${isActive(entry.to) ? "active" : ""}`}
                          aria-current={isActive(entry.to) ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                        >
                          <span className="mobile-nav__icon">
                            <i className={`bi ${entry.icon}`} aria-hidden="true" />
                          </span>
                          <span className="mobile-nav__text">
                            <strong>{entry.label}</strong>
                            <small>{entry.meta}</small>
                          </span>
                          <i
                            className="bi bi-chevron-right mobile-nav__chevron"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  }

                  const subId = `mobile-nav-sub-${entry.to.replace("\/", "")}`;

                  return (
                    <li key={entry.to} className="mobile-nav__item">
                      <button
                        type="button"
                        className={`mobile-nav__link mobile-nav__group ${
                          isActive(entry.to) ? "is-active" : ""
                        } ${groupOpen ? "is-open" : ""}`}
                        aria-expanded={groupOpen}
                        aria-controls={subId}
                        onClick={() => setOpenGroup(groupOpen ? null : entry.to)}
                      >
                        <span className="mobile-nav__icon">
                          <i className={`bi ${entry.icon}`} aria-hidden="true" />
                        </span>
                        <span className="mobile-nav__text">
                          <strong>{entry.label}</strong>
                          <small>{entry.meta}</small>
                        </span>
                        <i className="bi bi-chevron-down mobile-nav__chevron" aria-hidden="true" />
                      </button>

                      <div
                        id={subId}
                        className={`mobile-nav__sub ${groupOpen ? "is-open" : ""}`}
                      >
                        <div className="mobile-nav__sub-inner">
                          <ul className="mobile-nav__sublist">
                            {entry.children.map((child) => (
                              <li key={child.to}>
                                <Link
                                  to={child.to}
                                  className={`mobile-nav__sublink ${
                                    pathname === child.to ? "is-current" : ""
                                  }`}
                                  aria-current={pathname === child.to ? "page" : undefined}
                                  onClick={() => setMenuOpen(false)}
                                >
                                  <i className={`bi ${child.icon}`} aria-hidden="true" />
                                  <span>{child.label}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            to={entry.to}
                            className="mobile-nav__subfoot"
                            onClick={() => setMenuOpen(false)}
                          >
                            {entry.allLabel}
                            <i className="bi bi-arrow-right" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="mobile-nav__footer">
            <div className="mobile-nav__footer-text">
              <strong>Ready to explore?</strong>
              <span>Meet the modules, or talk to us.</span>
            </div>
            <Button to="/contact" icon="bi-arrow-up-right" onClick={() => setMenuOpen(false)}>
              Get started
            </Button>
            {/* Social links sit in their own row, always below the button. */}
            <nav className="mobile-nav__social" aria-label="Techstrota social media">
              <span className="mobile-nav__social-label">Follow us</span>
              <div className="mobile-nav__social-links">
                <a href="https://www.instagram.com/techstrota/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Techstrota on Instagram">
                  <i className="bi bi-instagram" aria-hidden="true" />
                </a>
                <a href="https://www.facebook.com/people/Tech-Strota/61550062532070/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Techstrota on Facebook">
                  <i className="bi bi-facebook" aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/company/techstrota/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Techstrota on LinkedIn">
                  <i className="bi bi-linkedin" aria-hidden="true" />
                </a>
                <a href="https://x.com/techstrota" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Techstrota on X (Twitter)">
                  <i className="bi bi-twitter-x" aria-hidden="true" />
                </a>
                <a href="https://www.youtube.com/@techstrota" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Techstrota on YouTube">
                  <i className="bi bi-youtube" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
