import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";

const suggestions = [
  { to: "/features", label: "Features overview", icon: "bi-grid" },
  { to: "/modules", label: "Modules overview", icon: "bi-layers" },
  { to: "/gallery", label: "Interface gallery", icon: "bi-images" },
  { to: "/faq", label: "FAQ", icon: "bi-question-circle" },
];

export default function NotFound() {
  return (
    <section className="hero" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="container-vault" style={{ paddingBlock: "60px" }}>
        <div className="split">
          <div>
            <div className="eyebrow">Error 404</div>
            <h1>
              That page is not in the <span className="accent">vault</span>.
            </h1>
            <p className="hero__lead">
              The address you opened does not match any ScanVault route. Nothing is broken — the link
              was probably mistyped or points to a page that was renamed.
            </p>
            <div className="btn-row">
              <Button to="/" icon="bi-house">
                Back to home
              </Button>
              <Button to="/modules" variant="ghost" icon="bi-layers">
                Browse modules
              </Button>
            </div>
          </div>

          <div className="panel panel--navy">
            <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Try one of these
            </h3>
            <ul className="ref-list">
              {suggestions.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>
                    <span>
                      <i className={`bi ${item.icon}`} aria-hidden="true" /> {item.label}
                    </span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
