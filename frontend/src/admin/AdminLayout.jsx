import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Icon from "./AdminIcons.jsx";
import { useAdminAuth } from "./AdminAuth.jsx";
import { initialOf } from "./adminUtils.js";

const navigation = [
  { to: "/admin", label: "Dashboard", icon: "dashboard", end: true },
  { to: "/admin/gallery", label: "Gallery", icon: "gallery" },
  { to: "/admin/messages", label: "Contact", icon: "messages" },
  { to: "/admin/account", label: "Account", icon: "account" },
];

const titles = {
  "/admin": "Dashboard",
  "/admin/gallery": "Gallery",
  "/admin/messages": "Contact",
  "/admin/account": "Account",
};

export default function AdminLayout() {
  const { user, unread, logout } = useAdminAuth();
  const { pathname } = useLocation();
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setSigningOut(false);
  }, [pathname]);

  const displayName = user?.displayName || user?.username || "Administrator";
  const title = titles[pathname] || "Dashboard";

  const handleLogout = async () => {
    setSigningOut(true);
    await logout();
  };

  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <Link className="brand" to="/admin">
          <span className="brand__mark">SV</span>
          <span className="brand__text">
            <strong>ScanVault</strong>
            <small>Admin console</small>
          </span>
        </Link>

        <nav className="admin-nav" aria-label="Admin sections">
          <p className="nav-label">Workspace</p>
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin-nav__link${isActive ? " is-active" : ""}`}
            >
              <span className="admin-nav__icon">
                <Icon name={item.icon} />
              </span>
              <span>{item.label}</span>
              {item.to === "/admin/messages" && unread > 0 && (
                <span className="admin-nav__badge">{unread}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__foot">
          <a className="site-link" href="/" target="_blank" rel="noreferrer">
            <span>
              <strong>ScanVault Site</strong>
              <small>View the public website</small>
            </span>
            <Icon name="external" />
          </a>

          <div className="user-chip">
            <span className="avatar">{initialOf(displayName)}</span>
            <span className="user-chip__text">
              <strong>{displayName}</strong>
              <small>@{user?.username}</small>
            </span>
            <button
              className="icon-btn"
              type="button"
              title="Sign out"
              aria-label="Sign out"
              onClick={handleLogout}
              disabled={signingOut}
            >
              <Icon name="logout" />
            </button>
          </div>
        </div>
      </aside>

      <main className="admin-content">
        <header className="admin-topbar">
          <div className="admin-topbar__lead">
            <p className="admin-topbar__eyebrow">
              <span>ScanVault</span>
              <i aria-hidden="true">/</i>
              {title}
            </p>
            <h1>{title}</h1>
          </div>
          <div className="admin-topbar__actions">
            <a className="btn btn--ghost btn--small" href="/" target="_blank" rel="noreferrer">
              <Icon name="external" /> Open site
            </a>
            <span className="admin-topbar__user" title={displayName}>
              {initialOf(displayName)}
            </span>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}
