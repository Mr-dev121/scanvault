import { useCallback, useEffect, useState } from "react";
import { useAdminAuth } from "../AdminAuth.jsx";
import { adminApi } from "../adminApi.js";
import { formatDate } from "../adminUtils.js";
import Flash from "../Flash.jsx";

const EMPTY_PASSWORD = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function AccountPage() {
  const { setUser } = useAdminAuth();
  const [account, setAccount] = useState(null);
  const [displayName, setDisplayName] = useState("");
  const [passwords, setPasswords] = useState(EMPTY_PASSWORD);
  const [status, setStatus] = useState("loading");
  const [flash, setFlash] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const load = useCallback(async () => {
    setStatus("loading");
    setFlash(null);

    try {
      const data = await adminApi.getAccount();
      setAccount(data.account);
      setDisplayName(data.account?.displayName || "");
      setStatus("ready");
    } catch (error) {
      setFlash({ type: "error", text: error.message || "Your account could not be loaded." });
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleProfile = async (event) => {
    event.preventDefault();
    setSavingProfile(true);
    setFlash(null);

    try {
      const data = await adminApi.saveProfile(displayName);
      setAccount((current) => ({ ...current, displayName }));
      if (data.user) setUser(data.user);
      setFlash({ type: "success", text: data.message });
    } catch (error) {
      setFlash({ type: "error", text: error.message || "Your profile could not be updated." });
    } finally {
      setSavingProfile(false);
    }
  };

  const updatePassword = (key) => (event) => {
    setPasswords((current) => ({ ...current, [key]: event.target.value }));
  };

  const handlePassword = async (event) => {
    event.preventDefault();
    setSavingPassword(true);
    setFlash(null);

    try {
      const data = await adminApi.changePassword(passwords);
      setPasswords(EMPTY_PASSWORD);
      if (data.user) setUser(data.user);
      setAccount((current) => ({ ...current, mustChangePassword: false }));
      setFlash({ type: "success", text: data.message });
    } catch (error) {
      setFlash({ type: "error", text: error.message || "Your password could not be changed." });
    } finally {
      setSavingPassword(false);
    }
  };

  if (status === "loading") {
    return (
      <section className="panel" role="status" aria-live="polite">
        <h2>Loading your account…</h2>
        <p className="muted">Loading your profile.</p>
      </section>
    );
  }

  if (status === "error") {
    return (
      <>
        {flash && <Flash type={flash.type}>{flash.text}</Flash>}
        <section className="panel">
          <h2>Your account could not be loaded</h2>
          <p>Make sure Apache and MySQL are running in XAMPP, then try again.</p>
          <div className="actions">
            <button className="btn" type="button" onClick={load}>Try again</button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {flash && <Flash type={flash.type}>{flash.text}</Flash>}

      {account?.mustChangePassword && (
        <Flash type="warning">
          You are still using the default password. Change it below to secure the dashboard.
        </Flash>
      )}

      <div className="split">
        <section className="panel">
          <div className="panel__head">
            <h2>Profile</h2>
          </div>
          <form className="form-stack" onSubmit={handleProfile}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input id="username" type="text" value={account?.username || ""} disabled />
            </div>
            <div className="field">
              <label htmlFor="display_name">Display name</label>
              <input
                id="display_name"
                name="display_name"
                type="text"
                maxLength={120}
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Administrator"
              />
            </div>
            <div className="actions">
              <button className="btn" type="submit" disabled={savingProfile}>
                {savingProfile ? "Saving…" : "Save profile"}
              </button>
            </div>
          </form>
        </section>

        <section className="panel">
          <div className="panel__head">
            <h2>Change password</h2>
          </div>
          <form className="form-stack" autoComplete="off" onSubmit={handlePassword}>
            <div className="field">
              <label htmlFor="current_password">Current password</label>
              <input
                id="current_password"
                name="current_password"
                type="password"
                autoComplete="current-password"
                value={passwords.currentPassword}
                onChange={updatePassword("currentPassword")}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="new_password">New password (8+ characters)</label>
              <input
                id="new_password"
                name="new_password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={passwords.newPassword}
                onChange={updatePassword("newPassword")}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="confirm_password">Confirm new password</label>
              <input
                id="confirm_password"
                name="confirm_password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={passwords.confirmPassword}
                onChange={updatePassword("confirmPassword")}
                required
              />
            </div>
            <div className="actions">
              <button className="btn" type="submit" disabled={savingPassword}>
                {savingPassword ? "Changing…" : "Change password"}
              </button>
            </div>
          </form>
        </section>
      </div>

      <section className="panel">
        <h2>Account details</h2>
        <dl className="kv">
          <dt>Last sign in</dt>
          <dd>{account?.lastLoginAt ? formatDate(account.lastLoginAt) : "This is the first sign in"}</dd>
          <dt>Account created</dt>
          <dd>{account?.createdAt ? formatDate(account.createdAt, false) : "—"}</dd>
        </dl>
      </section>
    </>
  );
}
