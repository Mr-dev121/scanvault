import Button from "./Button.jsx";

export default function CTA({
  eyebrow = "Ready when you are",
  title = "Explore the complete ScanVault experience",
  text = "Browse the product pages, open each role workspace, and review the real portal screenshots that back up the story.",
  actions = [
    { to: "/features", label: "Explore features", icon: "bi-grid" },
    { to: "/modules", label: "View modules", variant: "ghost", icon: "bi-layers" },
  ],
  meta = ["12 focused routes", "3 role workspaces", "Honest demo labelling"],
}) {
  return (
    <div className="cta-panel">
      <div className="cta-panel__inner">
        <div>
          <div className="eyebrow" style={{ color: "#67e8f9" }}>
            {eyebrow}
          </div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btn-row">
          {actions.map(({ label, ...action }) => (
            <Button key={action.to + label} {...action}>
              {label}
            </Button>
          ))}
        </div>
      </div>
      {meta.length > 0 && (
        <div className="cta-panel__meta">
          {meta.map((item) => (
            <span key={item}>
              <i className="bi bi-check2" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
