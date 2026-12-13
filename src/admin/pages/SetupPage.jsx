import { useState } from "react";
import { Link } from "react-router-dom";
import AdminLoading from "../AdminLoading.jsx";
import { useAdminAuth } from "../AdminAuth.jsx";
import { adminApi } from "../adminApi.js";
import Flash from "../Flash.jsx";

export default function SetupPage() {
  const { loading, user, installed, refresh } = useAdminAuth();
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");
  const [log, setLog] = useState([]);
  const [error, setError] = useState("");

  if (loading) return <AdminLoading label="Checking the database…" />;

  const runSetup = async () => {
    setRunning(true);
    setMessage("");
    setError("");

    try {
      const data = await adminApi.runInstall();
      setMessage(data.message || "Setup finished.");
      setLog(Array.isArray(data.log) ? data.log : []);
      await refresh();
    } catch (setupError) {
      setError(setupError.message || "Setup failed.");
    } finally {
      setRunning(false);
    }
  };

  const blocked = installed && !user;

  return (
    <main className="auth-shell">
      <div className="auth-card">
        <header className="auth-header">
          <Link className="brand brand--stacked" to="/admin/login" aria-label="ScanVault admin console">
            <span className="brand__mark" aria-hidden="true">SV</span>
            <span className="brand__text">
              <strong>ScanVault</strong>
              <small>Admin console</small>
            </span>
          </Link>
          <h1>ScanVault setup</h1>
          <p className="auth-sub">
            Prepares MySQL for the dashboard: the database, the tables and the default admin
            account.
          </p>
        </header>

        {message && <Flash type="success">{message}</Flash>}
        {error && <Flash type="error">{error}</Flash>}
        {blocked && (
          <Flash type="warning">
            ScanVault is already installed. Sign in first if you want to run setup again.
          </Flash>
        )}

        {!blocked && (
          <p className="muted">
            It is safe to run again — existing images, messages and accounts are kept.
          </p>
        )}

        {blocked ? (
          <div className="actions">
            <Link className="btn" to="/admin/login">Go to sign in</Link>
          </div>
        ) : (
          <div className="actions">
            <button className="btn" type="button" onClick={runSetup} disabled={running}>
              {running ? "Running setup…" : "Run setup"}
            </button>
            {!user && (
              <Link className="btn btn--ghost" to="/admin/login">Back to sign in</Link>
            )}
          </div>
        )}

        {log.length > 0 && (
          <ul className="install-log">
            {log.map((line, index) => (
              <li key={`${index}-${line}`}>{line}</li>
            ))}
          </ul>
        )}

        <aside className="auth-demo">
          <div className="auth-demo__label">What setup adds</div>
          <p className="auth-demo__note" style={{ textAlign: "left" }}>
            <code>images</code> gallery photos · <code>contact_messages</code> contact form
            messages · <code>admin_users</code> dashboard accounts.
          </p>
        </aside>
      </div>
    </main>
  );
}
