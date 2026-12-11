const configs = {
  admin: {
    title: "Dashboard",
    subtitle: "ExcelSource · Company admin",
    nav: [
      { label: "Dashboard", icon: "bi-grid-1x2-fill", active: true },
      { label: "Create users", icon: "bi-person-plus" },
      { label: "Manager list", icon: "bi-people" },
      { label: "User list", icon: "bi-person-lines-fill" },
      { label: "User photos", icon: "bi-images" },
      { label: "Assign company", icon: "bi-diagram-3" },
    ],
    stats: [
      { label: "Managers", value: "06", hint: "+1 this month" },
      { label: "Users", value: "24", hint: "of 30 allowed" },
      { label: "Documents", value: "1,284", hint: "+86 this week" },
    ],
    chartTitle: "Uploads this month",
    chartMeta: "1,284 total",
    bars: [42, 58, 36, 74, 62, 88, 54, 70, 96, 64, 80, 72],
    columns: ["Manager", "Limit", "Used"],
    rows: [
      ["exmanager1", "4", "1"],
      ["field.ops", "6", "4"],
      ["kiran.m", "5", "5"],
    ],
  },
  manager: {
    title: "Team workspace",
    subtitle: "Manager · Field operations",
    nav: [
      { label: "Overview", icon: "bi-grid-1x2-fill", active: true },
      { label: "My users", icon: "bi-people" },
      { label: "User photos", icon: "bi-images" },
      { label: "Reviews", icon: "bi-clipboard-check" },
      { label: "Reports", icon: "bi-bar-chart" },
      { label: "Settings", icon: "bi-sliders" },
    ],
    stats: [
      { label: "Team users", value: "04", hint: "limit 04" },
      { label: "Photos", value: "318", hint: "+24 today" },
      { label: "Pending", value: "07", hint: "needs review" },
    ],
    chartTitle: "Team uploads",
    chartMeta: "318 this month",
    bars: [30, 46, 62, 40, 72, 58, 84, 66, 52, 78, 60, 88],
    columns: ["User", "Photos", "Status"],
    rows: [
      ["saurabh", "128", "Active"],
      ["field.ops", "96", "Active"],
      ["saurabh", "61", "Review"],
    ],
  },
  user: {
    title: "My documents",
    subtitle: "User · ExcelSource",
    nav: [
      { label: "Overview", icon: "bi-grid-1x2-fill", active: true },
      { label: "My documents", icon: "bi-file-earmark-text" },
      { label: "Folders", icon: "bi-folder2" },
      { label: "Shared with me", icon: "bi-people" },
      { label: "Recent scans", icon: "bi-camera" },
      { label: "Profile", icon: "bi-person-circle" },
    ],
    stats: [
      { label: "Documents", value: "142", hint: "+12 this week" },
      { label: "Folders", value: "09", hint: "2 shared" },
      { label: "Storage", value: "68%", hint: "of 2 GB" },
    ],
    chartTitle: "Documents by category",
    chartMeta: "142 files",
    bars: [80, 52, 66, 44, 72, 38, 58, 62, 48, 70, 56, 76],
    columns: ["Document", "Folder", "Updated"],
    rows: [
      ["Invoice-2041.pdf", "Client approvals", "24 Nov"],
      ["Site-A-report.pdf", "Safety reports", "21 Nov"],
      ["Handover-04.jpg", "Site A · Foundation", "18 Nov"],
    ],
  },
};

export default function DashboardMockup({ variant = "admin", size = "", className = "" }) {
  const config = configs[variant] || configs.admin;

  return (
    <div className={`dash-mock dash-mock--wide ${size ? `dash-mock--${size}` : ""} ${className}`.trim()}>
      <aside className="dash-mock__side" aria-hidden="true">
        <div className="dash-mock__brand">
          <span className="dash-mock__logo">
            <i className="bi bi-archive" />
          </span>
          <span className="dash-mock__brand-name">ScanVault</span>
        </div>
        <div className="dash-mock__group">Workspace</div>
        {config.nav.map((item) => (
          <div key={item.label} className={`dash-mock__item ${item.active ? "is-active" : ""}`}>
            <i className={`bi ${item.icon}`} />
            {item.label}
          </div>
        ))}
      </aside>

      <div className="dash-mock__main">
        <div className="dash-mock__top">
          <div>
            <div className="dash-mock__title">{config.title}</div>
            <div style={{ fontSize: "7px", color: "#94a0b2" }}>{config.subtitle}</div>
          </div>
          <div className="dash-mock__meta">
            <span>Search</span>
            <span className="dash-mock__avatar">A</span>
          </div>
        </div>

        <div className="dash-mock__stats">
          {config.stats.map((stat) => (
            <div className="dash-mock__stat" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <em>{stat.hint}</em>
            </div>
          ))}
        </div>

        <div className="dash-mock__panel">
          <div className="dash-mock__panel-head">
            {config.chartTitle}
            <span>{config.chartMeta}</span>
          </div>
          <div className="dash-mock__chart">
            {config.bars.map((height, index) => (
              <span
                className="dash-mock__bar"
                key={`${height}-${index}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="dash-mock__panel" style={{ marginBottom: 0 }}>
          <div className="dash-mock__panel-head">
            Recent records
            <span>Latest</span>
          </div>
          <table className="dash-mock__table">
            <thead>
              <tr>
                {config.columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {config.rows.map((row) => (
                <tr key={row.join("-")}>
                  {row.map((cell, index) => (
                    <td key={`${cell}-${index}`}>
                      {index === row.length - 1 ? (
                        <span className="dash-mock__pill">{cell}</span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
