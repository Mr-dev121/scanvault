import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import AdminLoading from "../AdminLoading.jsx";
import { useAdminAuth } from "../AdminAuth.jsx";
import Flash from "../Flash.jsx";

function EyeIcon({ hidden }) {
  if (hidden) {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <path d="m1 1 22 22" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function LoginPage() {
  const { loading, user, installed, showDefaultAccount, login, error: authError } = useAdminAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) return <AdminLoading label="Checking your session…" />;
  if (user) return <Navigate to="/admin" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(username, password);
    } catch (loginError) {
      setError(loginError.message || "Sign in failed. Please try again.");
      setSubmitting(false);
    }
  };

  const capsLockHint = (event) => {
    if (typeof event.getModifierState !== "function") return;
    setCapsLock(event.getModifierState("CapsLock"));
  };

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
          <h1>Sign in</h1>
          <p className="auth-sub">
            Welcome back. Sign in to manage your gallery and contact messages.
          </p>
        </header>

        {authError && <Flash type="error">{authError}</Flash>}
        {error && <Flash type="error">{error}</Flash>}

        {!installed ? (
          <>
            <Flash type="warning">Run the setup installer before signing in.</Flash>
            <div className="actions">
              <Link className="btn" to="/admin/setup">Open setup</Link>
            </div>
          </>
        ) : (
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username" className="field-label">Username</label>
              <div className="field-input">
                <span className="field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck="false"
                  maxLength={60}
                  required
                  autoFocus
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="password" className="field-label">Password</label>
              <div className="field-input password-input">
                <span className="field-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  onKeyDown={capsLockHint}
                  onKeyUp={capsLockHint}
                  onBlur={() => setCapsLock(false)}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  aria-describedby="capslock-hint"
                />
                <button
                  type="button"
                  className="field-toggle"
                  aria-controls="password"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  <EyeIcon hidden={showPassword} />
                </button>
              </div>
              <p className="field-hint" id="capslock-hint" role="status" hidden={!capsLock}>
                Caps Lock is on.
              </p>
            </div>

            <button className={`btn btn--block${submitting ? " is-loading" : ""}`} type="submit" disabled={submitting} aria-busy={submitting}>
              <span>{submitting ? "Signing in…" : "Sign in"}</span>
            </button>
          </form>
        )}

        {showDefaultAccount && (
          <aside className="auth-demo" aria-label="Default setup account">
            <div className="auth-demo__label">Setup account still in use</div>
            <div className="auth-demo__row">
              <code>admin</code> <span className="auth-demo__sep">/</span> <code>admin123</code>
            </div>
            <p className="auth-demo__note">
              Sign in with these details, then change the password on the Account page. This notice
              disappears once it is changed.
            </p>
          </aside>
        )}
      </div>
    </main>
  );
}
