import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import "../styles/admin.css";
import { AdminAuthProvider, useAdminAuth } from "./AdminAuth.jsx";
import AdminLayout from "./AdminLayout.jsx";
import AdminLoading from "./AdminLoading.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SetupPage from "./pages/SetupPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import MessagesPage from "./pages/MessagesPage.jsx";
import AccountPage from "./pages/AccountPage.jsx";

const titles = {
  "/admin": "Dashboard",
  "/admin/login": "Sign in",
  "/admin/setup": "Setup",
  "/admin/gallery": "Gallery",
  "/admin/messages": "Contact",
  "/admin/account": "Account",
};

/** Signed-in pages: setup first, then login, then the dashboard shell. */
function RequireAdmin() {
  const { loading, user, installed } = useAdminAuth();
  const location = useLocation();

  if (loading) return <AdminLoading />;

  if (!installed) {
    return <Navigate to="/admin/setup" replace state={{ from: location.pathname }} />;
  }

  if (!user) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <AdminLayout />;
}

function AdminRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `${titles[pathname] || "Admin"} · ScanVault Admin`;
  }, [pathname]);

  return (
    <div className="admin-console">
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route path="setup" element={<SetupPage />} />
        <Route element={<RequireAdmin />}>
          <Route index element={<DashboardPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="account" element={<AccountPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </div>
  );
}

export default function AdminApp() {
  return (
    <AdminAuthProvider>
      <AdminRoutes />
    </AdminAuthProvider>
  );
}