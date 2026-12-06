const tabs = [
  { key: "Home", icon: "bi-house-door" },
  { key: "Folders", icon: "bi-folder2" },
  { key: "Scan", icon: "bi-upc-scan" },
  { key: "Search", icon: "bi-search" },
  { key: "Profile", icon: "bi-person" },
];

const folders = [
  { name: "Site A · Foundation", meta: "3 images · 1 PDF", count: "4" },
  { name: "Client approvals", meta: "8 images · 2 PDFs", count: "10" },
  { name: "Safety reports", meta: "5 images", count: "5" },
];

function SignalBars() {
  return (
    <svg className="phone__signal" viewBox="0 0 18 12" aria-hidden="true">
      <rect x="0" y="7.5" width="3" height="4.5" rx="1" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
      <rect x="10" y="3" width="3" height="9" rx="1" />
      <rect x="15" y="0.5" width="3" height="11.5" rx="1" opacity="0.35" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="phone__status">
      <span className="phone__status-left">
        <span className="phone__status-time">9:41</span>
        <span className="phone__carrier">5G</span>
      </span>
      <span className="phone__status-icons">
        <SignalBars />
        <i className="bi bi-wifi" aria-hidden="true" />
        <span className="phone__battery" aria-hidden="true">
          <span className="phone__battery-level" />
        </span>
        <span className="phone__battery-pct">78%</span>
      </span>
    </div>
  );
}

function AppBar({ title, back = false, action = "bi-sliders" }) {
  return (
    <div className="phone__appbar">
      {back ? (
        <span className="phone__icon-btn">
          <i className="bi bi-arrow-left" aria-hidden="true" />
        </span>
      ) : (
        <span className="phone__icon-btn" style={{ background: "#efeafd", color: "#6d5bd0" }}>
          <i className="bi bi-archive" aria-hidden="true" />
        </span>
      )}
      <span className="phone__appbar-title">{title}</span>
      <span className="phone__icon-btn">
        <i className={`bi ${action}`} aria-hidden="true" />
      </span>
    </div>
  );
}

function TabBar({ active }) {
  return (
    <div className="phone__tabbar">
      {tabs.map((tab) => (
        <span
          key={tab.key}
          className={`phone__tab ${tab.key === active ? "is-active" : ""} ${
            tab.key === "Scan" ? "phone__tab--scan" : ""
          }`}
        >
          <span className="phone__tab-icon">
            <i className={`bi ${tab.icon}`} aria-hidden="true" />
          </span>
          <span className="phone__tab-label">{tab.key}</span>
        </span>
      ))}
      <span className="phone__home-indicator" aria-hidden="true" />
    </div>
  );
}

function FolderRows({ count = 3 }) {
  return folders.slice(0, count).map((folder) => (
    <div className="phone__folder" key={folder.name}>
      <span className="phone__folder-icon">
        <i className="bi bi-folder-fill" aria-hidden="true" />
      </span>
      <div>
        <strong>{folder.name}</strong>
        <span>{folder.meta}</span>
      </div>
      <span className="phone__folder-meta">{folder.count}</span>
    </div>
  ));
}

function HomeScreen() {
  return (
    <>
      <AppBar title="ScanVault" />
      <div className="phone__body">
        <div className="phone__greeting">Welcome back</div>
        <div className="phone__heading">Saurabh&apos;s vault</div>

        <div className="phone__scan-card">
          <i className="bi bi-camera" aria-hidden="true" />
          <div>
            <strong>Scan a document</strong>
            <span>Capture straight into a folder</span>
          </div>
          <i className="bi bi-arrow-right" aria-hidden="true" style={{ marginLeft: "auto" }} />
        </div>

        <div className="phone__quick">
          <span className="phone__quick-item">
            <i className="bi bi-folder-plus" aria-hidden="true" />
            Folder
          </span>
          <span className="phone__quick-item">
            <i className="bi bi-cloud-arrow-up" aria-hidden="true" />
            Upload
          </span>
          <span className="phone__quick-item">
            <i className="bi bi-upc-scan" aria-hidden="true" />
            Scan
          </span>
          <span className="phone__quick-item">
            <i className="bi bi-camera" aria-hidden="true" />
            Camera
          </span>
        </div>

        <div className="phone__section-label">
          <span>My folders</span>
          <span>View all</span>
        </div>
        <FolderRows />
      </div>
      <TabBar active="Home" />
    </>
  );
}

function ScannerScreen() {
  return (
    <>
      <AppBar title="Scan document" back action="bi-lightning" />
      <div className="phone__body" style={{ padding: "0 14px" }}>
        <div className="phone__camera">
          <div className="phone__scan-frame">
            <span />
          </div>
          <div className="phone__scan-hint">Align the document inside the frame</div>
        </div>
      </div>
      <div style={{ padding: "8px 14px 4px", textAlign: "center" }}>
        <div className="phone__shutter" />
        <p style={{ fontSize: "7.4px", color: "#98a1b1", margin: "6px 0 0" }}>
          Auto-edge detection · capture demo
        </p>
      </div>
      <TabBar active="Scan" />
    </>
  );
}

function DocumentScreen() {
  return (
    <>
      <AppBar title="Invoice-2041.pdf" back action="bi-three-dots-vertical" />
      <div className="phone__body">
        <div className="phone__doc">
          <div className="phone__doc-page" />
          <div className="phone__row">
            <span>Scanned document</span>
            <strong>1.4 MB</strong>
          </div>
        </div>
        <div className="phone__row">
          <span>Folder</span>
          <strong>Client approvals</strong>
        </div>
        <div className="phone__row">
          <span>Uploaded</span>
          <strong>24 Nov 2026</strong>
        </div>
        <div className="phone__row">
          <span>Access</span>
          <strong>Team only</strong>
        </div>
        <div className="phone__quick" style={{ marginTop: "10px" }}>
          <span className="phone__quick-item">
            <i className="bi bi-download" aria-hidden="true" />
            Download
          </span>
          <span className="phone__quick-item">
            <i className="bi bi-share" aria-hidden="true" />
            Share
          </span>
          <span className="phone__quick-item">
            <i className="bi bi-arrows-move" aria-hidden="true" />
            Move
          </span>
          <span className="phone__quick-item">
            <i className="bi bi-trash3" aria-hidden="true" />
            Delete
          </span>
        </div>
      </div>
      <TabBar active="Folders" />
    </>
  );
}

function FoldersScreen() {
  return (
    <>
      <AppBar title="Folders" action="bi-plus-lg" />
      <div className="phone__body">
        <div className="phone__field">
          <i className="bi bi-search" aria-hidden="true" />
          Search folders
        </div>
        <div className="phone__section-label">
          <span>ExcelSource</span>
          <span>3 folders</span>
        </div>
        <FolderRows />
        <div className="phone__folder">
          <span className="phone__folder-icon">
            <i className="bi bi-folder-fill" aria-hidden="true" />
          </span>
          <div>
            <strong>Meeting notes</strong>
            <span>Subfolders: 1 · PDFs: 2</span>
          </div>
          <span className="phone__folder-meta">6</span>
        </div>
      </div>
      <TabBar active="Folders" />
    </>
  );
}

function SearchScreen() {
  return (
    <>
      <AppBar title="Search" back action="bi-funnel" />
      <div className="phone__body">
        <div className="phone__field">
          <i className="bi bi-search" aria-hidden="true" />
          invoice
        </div>
        <div className="phone__section-label">
          <span>3 results</span>
          <span>This week</span>
        </div>
        <div className="phone__doc">
          <div className="phone__row">
            <strong>Invoice-2041.pdf</strong>
            <span>1.4 MB</span>
          </div>
          <div className="phone__row">
            <span>Client approvals</span>
            <span>24 Nov</span>
          </div>
        </div>
        <div className="phone__doc">
          <div className="phone__row">
            <strong>Invoice-2038.pdf</strong>
            <span>920 KB</span>
          </div>
          <div className="phone__row">
            <span>Client approvals</span>
            <span>18 Nov</span>
          </div>
        </div>
        <div className="phone__doc">
          <div className="phone__row">
            <strong>Invoice-scan-01.jpg</strong>
            <span>2.1 MB</span>
          </div>
          <div className="phone__row">
            <span>Site A · Foundation</span>
            <span>11 Nov</span>
          </div>
        </div>
      </div>
      <TabBar active="Search" />
    </>
  );
}

function ProfileScreen() {
  return (
    <>
      <AppBar title="Profile" back action="bi-gear" />
      <div className="phone__body">
        <div className="phone__avatar">S</div>
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <strong style={{ fontSize: "10px", color: "#1a2233" }}>Saurabh</strong>
          <div style={{ fontSize: "7.6px", color: "#98a1b1" }}>saurabh@eipl.com</div>
        </div>
        <div className="phone__settings-row">
          <i className="bi bi-building" aria-hidden="true" />
          Company
          <span>ExcelSource</span>
        </div>
        <div className="phone__settings-row">
          <i className="bi bi-cloud-arrow-up" aria-hidden="true" />
          Auto upload
          <span>On</span>
        </div>
        <div className="phone__settings-row">
          <i className="bi bi-people" aria-hidden="true" />
          Shared with me
          <span>4 files</span>
        </div>
        <div className="phone__settings-row">
          <i className="bi bi-box-arrow-right" aria-hidden="true" />
          Log out
          <span />
        </div>
      </div>
      <TabBar active="Profile" />
    </>
  );
}

const screens = {
  home: HomeScreen,
  scanner: ScannerScreen,
  document: DocumentScreen,
  folders: FoldersScreen,
  search: SearchScreen,
  profile: ProfileScreen,
};

export default function PhoneMockup({ screen = "home", floating = false, className = "" }) {
  const Screen = screens[screen] || HomeScreen;

  return (
    <div className={`phone ${floating ? "phone--float" : ""} ${className}`.trim()}>
      <span className="phone__glow" aria-hidden="true" />
      <div className="phone__frame">
        <div className="phone__screen">
          <span className="phone__island" aria-hidden="true">
            <span className="phone__island-lens" />
          </span>
          <StatusBar />
          <Screen />
        </div>
      </div>
    </div>
  );
}
