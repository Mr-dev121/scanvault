import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AdminApp from "./admin/AdminApp.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import Features from "./pages/Features.jsx";
import Modules from "./pages/Modules.jsx";
import About from "./pages/About.jsx";
import MobileAppFeatures from "./pages/MobileAppFeatures.jsx";
import UserModule from "./pages/UserModule.jsx";
import ManagerModule from "./pages/ManagerModule.jsx";
import FAQ from "./pages/FAQ.jsx";
import Contact from "./pages/Contact.jsx";
import Gallery from "./pages/Gallery.jsx";
import AdminDashboardFeatures from "./pages/AdminDashboardFeatures.jsx";
import AdminModule from "./pages/AdminModule.jsx";
import NotFound from "./pages/NotFound.jsx";
import Preloader from "./components/Preloader.jsx";
import "./components/Preloader.css";

const pageTitles = {
  "/": "ScanVault — Smart Document Scanning & Management",
  "/about": "About ScanVault — Project Background & Scope",
  "/features": "Features — ScanVault Document Scanning Ecosystem",
  "/modules": "Modules — User, Manager and Admin Workspaces",
  "/features/mobile-app": "Mobile App Features — ScanVault Capture & Folders",
  "/modules/user": "User Module — Personal Document Workspace",
  "/modules/manager": "Manager Module — Team Documents & Activity",
  "/features/admin-dashboard": "Admin Dashboard Features — ScanVault Control Centre",
  "/modules/admin": "Admin Module — Organisation, Roles & Guardrails",
  "/gallery": "Gallery — Real ScanVault Screenshots",
  "/faq": "FAQ — ScanVault Frequently Asked Questions",
  "/contact": "Contact — Talk to the ScanVault Team",
};

function DocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] || "Page Not Found — ScanVault";
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // The admin console is a self-contained React app: no public header, footer
  // or preloader, and its own styles scoped under .admin-console.
  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    );
  }

  return (
    <div className="app-shell">
      <ScrollToTop />
      <DocumentTitle />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Preloader />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/features/mobile-app" element={<MobileAppFeatures />} />
          <Route path="/modules/user" element={<UserModule />} />
          <Route path="/modules/manager" element={<ManagerModule />} />
          <Route path="/features/admin-dashboard" element={<AdminDashboardFeatures />} />
          <Route path="/modules/admin" element={<AdminModule />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
