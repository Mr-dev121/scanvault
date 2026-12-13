import Button from "./Button.jsx";

export default function CTA({
  eyebrow = "Ready when you are",
  title = "See ScanVault in action",
  text = "Browse the features, meet each role, and check real screenshots — no stock photos, no fluff.",
  actions = [
    { to: "/features", label: "See features", icon: "bi-grid" },
    { to: "/modules", label: "Meet the modules", variant: "ghost", icon: "bi-layers" },
  ],
  meta = ["9 simple features", "3 access levels", "Real screenshots only"],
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
