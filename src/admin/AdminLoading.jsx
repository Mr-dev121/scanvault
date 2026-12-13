/** Full-height loading screen used while the session is being checked. */
export default function AdminLoading({ label = "Loading the admin console…" }) {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div style={{ display: "grid", justifyItems: "center", gap: "14px" }}>
        <span className="spinner" aria-hidden="true" />
        <p>{label}</p>
      </div>
    </div>
  );
}
