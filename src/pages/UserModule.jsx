import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";

const documents = [
  {
    id: "inv-2041",
    name: "Invoice-2041.pdf",
    category: "Invoices",
    folder: "Client approvals",
    size: "1.4 MB",
    uploaded: "24 Nov 2026",
    type: "PDF · 2 pages",
    access: "Team only",
  },
  {
    id: "site-a",
    name: "Site-A-foundation-report.pdf",
    category: "Site reports",
    folder: "Site A · Foundation",
    size: "3.8 MB",
    uploaded: "21 Nov 2026",
    type: "PDF · 9 pages",
    access: "Manager + admin",
  },
  {
    id: "handover-04",
    name: "Handover-form-04.jpg",
    category: "Site reports",
    folder: "Site A · Foundation",
    size: "2.1 MB",
    uploaded: "18 Nov 2026",
    type: "Image · JPG",
    access: "Team only",
  },
  {
    id: "safety-brief",
    name: "Safety-briefing-nov.pdf",
    category: "Safety",
    folder: "Safety reports",
    size: "980 KB",
    uploaded: "16 Nov 2026",
    type: "PDF · 4 pages",
    access: "Whole company",
  },
  {
    id: "po-118",
    name: "Purchase-order-118.pdf",
    category: "Invoices",
    folder: "Client approvals",
    size: "610 KB",
    uploaded: "12 Nov 2026",
    type: "PDF · 1 page",
    access: "Team only",
  },
  {
    id: "approval-letter",
    name: "Client-approval-letter.pdf",
    category: "Approvals",
    folder: "Client approvals",
    size: "420 KB",
    uploaded: "08 Nov 2026",
    type: "PDF · 1 page",
    access: "Manager + admin",
  },
  {
    id: "attendance",
    name: "Attendance-week-44.jpg",
    category: "Records",
    folder: "HR records",
    size: "1.2 MB",
    uploaded: "02 Nov 2026",
    type: "Image · JPG",
    access: "Private",
  },
];

const categories = ["All", "Invoices", "Site reports", "Safety", "Approvals", "Records"];

const categoryCards = [
  { icon: "bi-receipt", label: "Invoices", count: 24, note: "Purchase orders and billing documents" },
  { icon: "bi-clipboard-data", label: "Site reports", count: 18, note: "Progress, foundation and handover records" },
  { icon: "bi-shield-exclamation", label: "Safety", count: 11, note: "Briefings and inspection sheets" },
  { icon: "bi-patch-check", label: "Approvals", count: 9, note: "Signed client approvals" },
];

const responsibilities = [
  "Sign in to the mobile app with credentials issued by a manager.",
  "Browse only the folders assigned to their company and team.",
  "Capture documents with the camera or upload existing media.",
  "Create subfolders so new documents stay organised.",
  "Search, preview, download and share their own documents.",
  "Manage profile, auto-upload preference and session settings.",
];

export default function UserModule() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(documents[0].id);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return documents.filter((doc) => {
      const matchesCategory = activeCategory === "All" || doc.category === activeCategory;
      const matchesQuery =
        !term ||
        doc.name.toLowerCase().includes(term) ||
        doc.folder.toLowerCase().includes(term) ||
        doc.category.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const selected = documents.find((doc) => doc.id === selectedId) || documents[0];

  return (
    <>
      <PageHero
        eyebrow="User module · Tier 03"
        title="A calm personal workspace for captured documents"
        text="The user module is the mobile-first side of ScanVault: everything a field user needs to capture, organise and find their own documents, and nothing they should not see."
        breadcrumb={[{ label: "Modules", to: "/modules" }, { label: "User Module" }]}
        note="Route: /modules/user"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Responsibilities"
                title="What a user can and cannot do"
                text="The user scope is deliberately small. Access is issued by a manager, and administrative surfaces are never exposed on the device."
              />
              <ul className="check-list">
                {responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="chip-row mt-32">
                <span className="chip">
                  <i className="bi bi-phone" aria-hidden="true" /> App only
                </span>
                <span className="chip">
                  <i className="bi bi-folder" aria-hidden="true" /> Own folders
                </span>
                <span className="chip">
                  <i className="bi bi-lock" aria-hidden="true" /> No portal access
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100} className="split-visual">
              <div className="mockup-frame" style={{ display: "flex", justifyContent: "center" }}>
                <div className="phone-shot">
                  <img
                    src="/assets/images/mobile-app/mobile-folder-list.jpeg"
                    alt="ScanVault mobile app showing nested document folders"
                  />
                </div>
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", margin: "16px 0 0" }}>
                Real app screenshot · folder navigator. More screens are in the{" "}
                <Link to="/gallery">gallery</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Document overview"
              title="Every document has a category, a folder and an owner"
              text="The explorer below is a working front-end demonstration with sample documents. Filter by category or search by name and folder, then open a document to see its details."
            />
          </Reveal>

          <div className="demo-explorer">
            <Reveal>
              <div className="panel" style={{ height: "100%" }}>
                <div className="explorer-toolbar">
                  <div className="search-input">
                    <i className="bi bi-search" aria-hidden="true" />
                    <label className="visually-hidden" htmlFor="document-search">
                      Search sample documents
                    </label>
                    <input
                      id="document-search"
                      type="search"
                      placeholder="Search by name or folder"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                    />
                  </div>
                  <span className="explorer-count">
                    {filtered.length} of {documents.length}
                  </span>
                </div>

                <div className="filter-row" role="group" aria-label="Filter documents by category">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      className={`filter-btn ${activeCategory === category ? "is-active" : ""}`}
                      aria-pressed={activeCategory === category}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="doc-list">
                  {filtered.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      className={`doc-item ${selected.id === doc.id ? "is-active" : ""}`}
                      onClick={() => setSelectedId(doc.id)}
                      aria-pressed={selected.id === doc.id}
                    >
                      <span className="doc-item__icon">
                        <i
                          className={`bi ${doc.type.startsWith("Image") ? "bi-file-earmark-image" : "bi-file-earmark-pdf"}`}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="doc-item__body">
                        <strong>{doc.name}</strong>
                        <span>
                          {doc.folder} · {doc.category}
                        </span>
                      </span>
                      <span className="doc-item__meta">
                        {doc.size}
                        <br />
                        {doc.uploaded}
                      </span>
                    </button>
                  ))}
                </div>

                {filtered.length === 0 && (
                  <div className="explorer-empty">
                    <i className="bi bi-inbox" aria-hidden="true" />
                    <p>No sample documents match that search. Try clearing the filter.</p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setQuery("");
                        setActiveCategory("All");
                      }}
                    >
                      Reset demo filters
                    </Button>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="panel panel--navy" style={{ height: "100%" }}>
                <div className="mockup-frame__label" style={{ color: "rgba(184,207,232,.7)" }}>
                  <i className="bi bi-file-earmark-text" aria-hidden="true" /> Document details
                </div>
                <h3 style={{ fontSize: "1.15rem", wordBreak: "break-word" }}>{selected.name}</h3>
                <dl className="detail-list">
                  <div>
                    <dt>Category</dt>
                    <dd>{selected.category}</dd>
                  </div>
                  <div>
                    <dt>Folder</dt>
                    <dd>{selected.folder}</dd>
                  </div>
                  <div>
                    <dt>File type</dt>
                    <dd>{selected.type}</dd>
                  </div>
                  <div>
                    <dt>Size</dt>
                    <dd>{selected.size}</dd>
                  </div>
                  <div>
                    <dt>Uploaded</dt>
                    <dd>{selected.uploaded}</dd>
                  </div>
                  <div>
                    <dt>Access</dt>
                    <dd>{selected.access}</dd>
                  </div>
                </dl>
                <div className="btn-row" style={{ marginTop: "22px" }}>
                  <Button variant="ghost" size="sm" icon="bi-download">
                    Download
                  </Button>
                  <Button variant="ghost" size="sm" icon="bi-share">
                    Share
                  </Button>
                </div>
                <p style={{ fontSize: "0.74rem", marginTop: "18px", marginBottom: 0, color: "rgba(184,207,232,.62)" }}>
                  Demonstration only — the buttons do not fetch a real file.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Categories & folders"
              title="Structure that survives a busy week"
              text="Categories group documents by purpose; folders group them by project or team. A document can be found from either direction."
              center
            />
          </Reveal>

          <div className="grid-4">
            {categoryCards.map((card, index) => (
              <Reveal key={card.label} delay={index * 60}>
                <div className="feature-card" style={{ textAlign: "center" }}>
                  <div className="feature-card__icon" style={{ margin: "0 auto 14px" }}>
                    <i className={`bi ${card.icon}`} aria-hidden="true" />
                  </div>
                  <div className="stat-band__value" style={{ fontSize: "1.5rem" }}>
                    {card.count}
                  </div>
                  <h3 style={{ fontSize: "1rem" }}>{card.label}</h3>
                  <p style={{ fontSize: "0.83rem" }}>{card.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-muted-vault center mt-32" style={{ fontSize: "0.78rem" }}>
            Counts are sample data used to demonstrate the user workspace.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Profile & settings"
                title="The few settings a field user actually changes"
                text="Profile screens stay short: company context, upload behaviour and session control."
              />
              <div className="panel panel--flat">
                <div className="settings-row">
                  <span>
                    <i className="bi bi-building" aria-hidden="true" /> Company workspace
                  </span>
                  <strong>ExcelSource</strong>
                </div>
                <div className="settings-row">
                  <span>
                    <i className="bi bi-cloud-arrow-up" aria-hidden="true" /> Auto upload
                  </span>
                  <strong>Enabled</strong>
                </div>
                <div className="settings-row">
                  <span>
                    <i className="bi bi-people" aria-hidden="true" /> Shared with me
                  </span>
                  <strong>4 files</strong>
                </div>
                <div className="settings-row">
                  <span>
                    <i className="bi bi-box-arrow-right" aria-hidden="true" /> Log out
                  </span>
                  <strong>Ends session</strong>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="workflow">
                {[
                  { title: "Account issued", text: "A manager creates the user inside a company and shares credentials." },
                  { title: "Login with token", text: "The app receives a token and loads only the folders in scope." },
                  { title: "Capture & organise", text: "Scan or upload documents into a chosen folder." },
                  { title: "Upload confirmed", text: "The queued media is pushed to storage and visible to the manager." },
                ].map((step, index) => (
                  <div className="workflow-step" key={step.title}>
                    <span className="workflow-step__index">0{index + 1}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Next: the manager who issued that account"
              text="See how a manager provisions users, watches uploads and stays inside their assigned quota."
              actions={[
                { to: "/modules/manager", label: "Open manager module", icon: "bi-people" },
                { to: "/features/mobile-app", label: "Mobile screens", variant: "ghost", icon: "bi-phone" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
