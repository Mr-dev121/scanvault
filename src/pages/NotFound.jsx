import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";

const suggestions = [
  { to: "/features", label: "See the features", icon: "bi-grid" },
  { to: "/modules", label: "Meet the modules", icon: "bi-layers" },
  { to: "/gallery", label: "Browse real photos", icon: "bi-images" },
  { to: "/faq", label: "Read quick answers", icon: "bi-question-circle" },
];

export default function NotFound() {
  return (
    <section className="hero" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="container-vault" style={{ paddingBlock: "60px" }}>
        <div className="split">
          <div>
            <div className="eyebrow">Page not found</div>
            <h1>
              Oops — that page isn't in the <span className="accent">vault</span>.
            </h1>
            <p className="hero__lead">
              The link might be mistyped, or the page moved. No worries — try one of these
              instead:
            </p>
            <div className="btn-row">
              <Button to="/" icon="bi-house">
                Go home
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
