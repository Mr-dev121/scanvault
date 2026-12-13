import { Link } from "react-router-dom";

export default function FeatureCard({ icon, title, text, tag, to, linkLabel }) {
  const body = (
    <>
      <div className="feature-card__icon">
        <i className={`bi ${icon}`} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      {tag && <span className="feature-card__tag">{tag}</span>}
      {to && (
        <span className="link-arrow" style={{ marginTop: "16px" }}>
          {linkLabel || "Read more"}
          <i className="bi bi-arrow-right" aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className="feature-card d-block" style={{ color: "inherit" }}>
        {body}
      </Link>
    );
  }

  return <div className="feature-card">{body}</div>;
}
