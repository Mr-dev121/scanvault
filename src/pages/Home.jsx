
import { Link } from "react-router-dom";
import {
  ShieldCheck, ScanLine, Cloud,
  LockKeyhole, ArrowRight, FileText
} from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="tag">
            ✦ SMART DOCUMENT MANAGEMENT
          </span>

          <h1>
            Scan Smarter.<br />
            <span>Store Safer.</span>
            <br />Stay Organized.
          </h1>

          <p>
            ScanVault makes document scanning, secure storage
            and digital organization simple. Everything you
            need in one intelligent platform.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/features" className="outline-btn">
              Explore Features
            </Link>
          </div>

          <div className="trust">
            <ShieldCheck size={18} />
            Secure Document Management
          </div>
        </div>

        <div className="dashboard-preview">
          <div className="preview-top">
            <span>ScanVault Dashboard</span>
            <span className="online">● Secure</span>
          </div>

          <div className="preview-heading">
            <small>WELCOME BACK</small>
            <h2>Your Digital Vault</h2>
          </div>

          <div className="stats">
            <div>
              <FileText />
              <h2>248</h2>
              <small>Documents</small>
            </div>
            <div>
              <ScanLine />
              <h2>86</h2>
              <small>Scans</small>
            </div>
          </div>

          <div className="secure-card">
            <ShieldCheck size={38} />
            <div>
              <strong>Your files are protected</strong>
              <p>Secure digital document storage</p>
            </div>
          </div>

          <div className="file-row">
            <FileText /> Business_Document.pdf
            <span>PDF</span>
          </div>
          <div className="file-row">
            <FileText /> Personal_Files.pdf
            <span>PDF</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <span className="tag">WHY SCANVAULT</span>
          <h2>Everything You Need.<br />One Secure Platform.</h2>
          <p>Powerful tools to manage your digital documents.</p>
        </div>

        <div className="feature-grid">
          <Feature icon={<ScanLine />} title="Smart Scanning"
            desc="Digitize your documents with a simple scanning workflow." />
          <Feature icon={<ShieldCheck />} title="Advanced Security"
            desc="Protect your important files with secure storage practices." />
          <Feature icon={<Cloud />} title="Cloud Storage"
            desc="Keep your digital documents organized and accessible." />
          <Feature icon={<LockKeyhole />} title="Privacy First"
            desc="Manage access to your important digital information." />
        </div>
      </section>

      <section className="cta">
        <h2>Your Digital Life Deserves Better Security.</h2>
        <p>Start organizing your documents with ScanVault.</p>
        <Link to="/register" className="primary-btn">
          Create Free Account <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
