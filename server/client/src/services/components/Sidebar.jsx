
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Files, Upload, ScanLine,
  Folder, Star, User, ShieldCheck, Settings, LogOut
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();

  const links = [
    ["/dashboard", "Overview", LayoutDashboard],
    ["/documents", "My Documents", Files],
    ["/upload", "Upload Files", Upload],
    ["/scanner", "Scanner", ScanLine],
    ["/folders", "Folders", Folder],
    ["/favorites", "Favorites", Star],
    ["/profile", "My Profile", User]
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <ShieldCheck /> ScanVault
      </div>

      <p className="sidebar-label">WORKSPACE</p>

      {links.map(([url, title, Icon]) => (
        <NavLink key={url} to={url} className="side-link">
          <Icon size={19} /> {title}
        </NavLink>
      ))}

      {user?.role === "admin" && (
        <>
          <p className="sidebar-label">ADMINISTRATION</p>
          <NavLink to="/admin" className="side-link">
            <Settings size={19} /> Admin Panel
          </NavLink>
        </>
      )}

      <div className="sidebar-bottom">
        <strong>{user?.name}</strong>
        <small>{user?.email}</small>
        <button onClick={logout}><LogOut size={17}/> Sign Out</button>
      </div>
    </aside>
  );
}
