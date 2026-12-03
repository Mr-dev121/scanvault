import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>ScanVault<span>.</span></h2>
        <p>Your documents. Your control. Your secure digital vault.</p>
      </div>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/features">Features</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <p>© 2026 ScanVault. All rights reserved.</p>
    </footer>
  );
}