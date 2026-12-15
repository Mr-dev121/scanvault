import { Link } from "react-router-dom";

export default function PageHero({ eyebrow, title, text, note, breadcrumb = [], children, className = "" }) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="container-vault">
        {breadcrumb.length > 0 && (
          <nav className="breadcrumb-vault" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumb.map((crumb) => (
              <span key={crumb.label} style={{ display: "inline-flex", gap: "8px", alignItems: "center" }}>
                <i className="bi bi-chevron-right" aria-hidden="true" style={{ fontSize: "0.6rem" }} />
                {crumb.to ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {note && (
          <div className="page-hero__note">
            <i className="bi bi-info-circle" aria-hidden="true" />
            {note}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
