import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { features } from "../data/features.js";
import { modules } from "../data/modules.js";

const pageCommands = [
  { to: "/", label: "Home", meta: "Product overview and live portal demo", icon: "bi-house-door", group: "Page", keywords: "start landing scanvault" },
  { to: "/features", label: "Features overview", meta: "All nine capabilities", icon: "bi-grid-1x2", group: "Page", keywords: "capabilities matrix" },
  { to: "/modules", label: "Modules overview", meta: "Compare the three role workspaces", icon: "bi-layers", group: "Page", keywords: "roles compare" },
  { to: "/features/mobile-app", label: "Mobile application", meta: "Capture, folders, search and upload", icon: "bi-phone", group: "Page", keywords: "flutter app scanner" },
  { to: "/features/admin-dashboard", label: "Admin dashboard", meta: "Metrics, guardrails and controls", icon: "bi-speedometer2", group: "Page", keywords: "portal charts capacity" },
  { to: "/modules/user", label: "User module", meta: "Tier 03 · personal document workspace", icon: "bi-person-badge", group: "Module", keywords: "tier 3 capture" },
  { to: "/modules/manager", label: "Manager module", meta: "Tier 02 · team documents and quotas", icon: "bi-people", group: "Module", keywords: "tier 2 team" },
  { to: "/modules/admin", label: "Admin module", meta: "Tier 01 · company control centre", icon: "bi-buildings", group: "Module", keywords: "tier 1 company" },
  { to: "/about", label: "About ScanVault", meta: "Background, scope and technology", icon: "bi-info-circle", group: "Page", keywords: "project story stack" },
  { to: "/gallery", label: "Gallery", meta: "Photos managed in the admin panel", icon: "bi-images", group: "Page", keywords: "photos lightbox" },
  { to: "/faq", label: "FAQ", meta: "Eleven straight answers", icon: "bi-question-circle", group: "Page", keywords: "questions help" },
  { to: "/contact", label: "Contact", meta: "Send a message to the admin panel", icon: "bi-envelope", group: "Page", keywords: "form message email" },
];

const featureCommands = features.map((feature) => ({
  to: "/features",
  label: feature.title,
  meta: `${feature.tag} · capability`,
  icon: feature.icon,
  group: "Feature",
  keywords: feature.text,
}));

const moduleCommands = modules.map((module) => ({
  to: `/modules/${module.slug}`,
  label: module.name,
  meta: `${module.tier} · ${module.preview}`,
  icon: module.icon,
  group: "Module",
  keywords: module.summary,
}));

const commands = [...pageCommands, ...moduleCommands, ...featureCommands];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return commands.slice(0, 9);

    return commands
      .map((command) => {
        const haystack = `${command.label} ${command.meta} ${command.group} ${command.keywords}`.toLowerCase();
        const score = command.label.toLowerCase().startsWith(term)
          ? 0
          : command.label.toLowerCase().includes(term)
            ? 1
            : haystack.includes(term)
              ? 2
              : -1;
        return { command, score };
      })
      .filter((entry) => entry.score >= 0)
      .sort((a, b) => a.score - b.score)
      .slice(0, 10)
      .map((entry) => entry.command);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;

    setQuery("");
    setActiveIndex(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());

    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const go = (command) => {
    if (!command) return;
    navigate(command.to);
    onClose();
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (results.length ? (index + 1) % results.length : 0));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0,
      );
    }
    if (event.key === "Enter") {
      event.preventDefault();
      go(results[activeIndex]);
    }
  };

  return (
    <div
      className="command-palette"
      role="dialog"
      aria-modal="true"
      aria-label="Search ScanVault pages, modules and features"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="command-palette__panel">
        <div className="command-palette__search">
          <i className="bi bi-search" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search pages, modules and features…"
            aria-label="Search pages, modules and features"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `palette-option-${activeIndex}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <button type="button" className="command-palette__close" onClick={onClose} aria-label="Close search">
            <kbd>esc</kbd>
          </button>
        </div>

        <div className="command-palette__meta">
          <span>{query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Quick links"}</span>
          <span>Use ↑ ↓ then Enter</span>
        </div>

        <ul id="palette-results" className="command-palette__list" role="listbox" aria-label="Search results">
          {results.map((command, index) => (
            <li
              key={`${command.group}-${command.label}-${command.to}`}
              id={`palette-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
            >
              <button
                type="button"
                className={`command-palette__item ${index === activeIndex ? "is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => go(command)}
              >
                <span className="command-palette__icon">
                  <i className={`bi ${command.icon}`} aria-hidden="true" />
                </span>
                <span className="command-palette__text">
                  <strong>{command.label}</strong>
                  <small>{command.meta}</small>
                </span>
                <span className="command-palette__group">{command.group}</span>
                <i className="bi bi-arrow-return-left command-palette__enter" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        {results.length === 0 && (
          <div className="command-palette__empty">
            <i className="bi bi-search" aria-hidden="true" />
            <p>No page matches “{query}”. Try “module”, “scan”, “capacity” or “gallery”.</p>
          </div>
        )}

        <span className="visually-hidden" aria-live="polite">
          {results[activeIndex] ? results[activeIndex].label : "No results"}
        </span>

        <div className="command-palette__foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
          <span className="command-palette__brand">ScanVault quick search</span>
        </div>
      </div>
    </div>
  );
}
