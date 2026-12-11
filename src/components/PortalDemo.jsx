import { useMemo, useState } from "react";

const roles = [
  { id: "admin", label: "Admin", icon: "bi-buildings", blurb: "Company governance" },
  { id: "manager", label: "Manager", icon: "bi-people", blurb: "Team operations" },
  { id: "user", label: "User", icon: "bi-phone", blurb: "Mobile capture" },
];

const rolesSeed = [
  { name: "exmanager1", email: "manager@company.com", limit: 4, used: 1 },
  { name: "field.ops", email: "ops@company.com", limit: 6, used: 4 },
  { name: "kiran.m", email: "kiran@company.com", limit: 5, used: 5 },
];

const teamSeed = [
  { name: "saurabh", email: "saurabh@company.com", photos: 128, status: "Active" },
  { name: "field.ops", email: "ops@company.com", photos: 96, status: "Active" },
  { name: "field.ops", email: "ops@company.com", photos: 61, status: "Review" },
];

const userDocs = [
  { name: "Invoice-2041.pdf", folder: "Client approvals", size: "1.4 MB" },
  { name: "Site-A-report.pdf", folder: "Site A · Foundation", size: "3.8 MB" },
  { name: "Handover-04.jpg", folder: "Site A · Foundation", size: "2.1 MB" },
  { name: "Safety-briefing-nov.pdf", folder: "Safety reports", size: "980 KB" },
];

const navByRole = {
  admin: ["Dashboard", "Create users", "Manager list", "User list", "Manager photos", "Assign company"],
  manager: ["Overview", "My users", "User photos", "Review queue", "Reports", "Settings"],
  user: ["My documents", "Folders", "Recent scans", "Shared with me", "Profile"],
};

function Donut({ used, total }) {
  const safeTotal = Math.max(total, 1);
  const ratio = Math.min(used / safeTotal, 1);
  const radius = 46;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="portal-donut" role="img" aria-label={`${used} of ${total} capacity used`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="portal-donut__track" cx="60" cy="60" r={radius} />
        <circle
          className="portal-donut__value"
          cx="60"
          cy="60"
          r={radius}
          strokeDasharray={`${circumference * ratio} ${circumference}`}
        />
      </svg>
      <div className="portal-donut__label">
        <strong>{Math.round(ratio * 100)}%</strong>
        <span>used</span>
      </div>
    </div>
  );
}

export default function PortalDemo() {
  const [role, setRole] = useState("admin");
  const [managers, setManagers] = useState(rolesSeed);
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState("");

  const totalLimit = managers.reduce((sum, item) => sum + item.limit, 0);
  const totalUsed = managers.reduce((sum, item) => sum + item.used, 0);

  const filteredManagers = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return managers;
    return managers.filter(
      (item) =>
        item.name.toLowerCase().includes(term) || item.email.toLowerCase().includes(term),
    );
  }, [managers, query]);

  const current = managers[selected] || managers[0];
  const remaining = Math.max(current.limit - current.used, 0);
  const blocked = remaining === 0;

  const updateLimit = (value) => {
    setManagers((list) =>
      list.map((item, index) =>
        index === selected
          ? { ...item, limit: value, used: Math.min(item.used, value) }
          : item,
      ),
    );
  };

  const simulateUpload = () => {
    setManagers((list) =>
      list.map((item, index) =>
        index === selected && item.used < item.limit
          ? { ...item, used: item.used + 1 }
          : item,
      ),
    );
  };

  return (
    <div className="portal-demo">
      <div className="portal-demo__bar">
        <div className="portal-demo__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="portal-demo__url">
          <i className="bi bi-lock-fill" aria-hidden="true" /> techstrota.cloud/admin
        </span>
        <span className="badge-soft badge-soft--concept">
          <i className="bi bi-pen" aria-hidden="true" /> Interactive demo
        </span>
      </div>

      <div className="portal-demo__body">
        <aside className="portal-demo__side">
          <div className="portal-demo__brand">
            <span className="portal-demo__logo" aria-hidden="true">
              S
            </span>
            <span>
              <strong>ScanVault</strong>
              <small>By Techstrota</small>
            </span>
          </div>

          <div className="portal-demo__roles" role="group" aria-label="Demo role">
            {roles.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={role === item.id}
                className={`portal-demo__role ${role === item.id ? "is-active" : ""}`}
                onClick={() => setRole(item.id)}
              >
                <i className={`bi ${item.icon}`} aria-hidden="true" />
                <span>
                  {item.label}
                  <small>{item.blurb}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="portal-demo__nav">
            {navByRole[role].map((item, index) => (
              <span key={item} className={index === 0 ? "is-active" : ""}>
                <i className={`bi ${index === 0 ? "bi-grid-1x2-fill" : "bi-circle"}`} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </aside>

        <div className="portal-demo__main">
          <div className="portal-demo__heading">
            <div>
              <span className="portal-demo__kicker">ExcelSource · {role}</span>
              <h3>{role === "admin" ? "Dashboard" : role === "manager" ? "Team workspace" : "My documents"}</h3>
            </div>
            <span className="portal-demo__avatar" aria-hidden="true">
              T
            </span>
          </div>

          {role === "admin" && (
            <>
              <div className="portal-demo__stats">
                <div>
                  <span>Managers</span>
                  <strong>{managers.length}</strong>
                  <em>Company scope</em>
                </div>
                <div>
                  <span>Total limit</span>
                  <strong>{totalLimit}</strong>
                  <em>{totalLimit - totalUsed} available</em>
                </div>
                <div>
                  <span>Used seats</span>
                  <strong>{totalUsed}</strong>
                  <em>{blocked ? "Capacity alert" : "Within allowance"}</em>
                </div>
              </div>

              <div className="portal-demo__grid">
                <div className="portal-demo__card">
                  <div className="portal-demo__card-head">
                    <span>Usage vs remaining</span>
                    <span className="portal-demo__legend">
                      <i className="is-used" /> Used <i className="is-free" /> Remaining
                    </span>
                  </div>
                  <div className="portal-demo__chart-wrap">
                    <Donut used={totalUsed} total={totalLimit} />
                    <div className="portal-demo__chart-copy">
                      <strong>
                        {totalUsed} / {totalLimit} seats
                      </strong>
                      <p>Each manager consumes one seat per created user account.</p>
                    </div>
                  </div>
                </div>

                <div className="portal-demo__card">
                  <div className="portal-demo__card-head">
                    <span>{current.name}</span>
                    <span className={blocked ? "portal-demo__flag is-danger" : "portal-demo__flag"}>
                      {blocked ? "Limit reached" : "Active"}
                    </span>
                  </div>
                  <div className="portal-demo__controls">
                    <label htmlFor="demo-limit">
                      Max limit <b>{current.limit}</b>
                    </label>
                    <input
                      id="demo-limit"
                      type="range"
                      min="1"
                      max="8"
                      step="1"
                      value={current.limit}
                      onChange={(event) => updateLimit(Number(event.target.value))}
                    />
                    <div className="portal-demo__created">
                      <span>{current.used} of {current.limit} seats used</span>
                      <button type="button" onClick={simulateUpload} disabled={blocked}>
                        <i className="bi bi-plus-lg" aria-hidden="true" /> Simulate user
                      </button>
                    </div>
                    <div className="meter">
                      <span
                        className="meter__fill"
                        style={{ width: `${(current.used / Math.max(current.limit, 1)) * 100}%` }}
                      />
                    </div>
                    <p className="portal-demo__hint">
                      {blocked
                        ? "Cannot create more users. Contact the super admin to increase the allowance."
                        : `${remaining} seat${remaining === 1 ? "" : "s"} available for ${current.name}.`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="portal-demo__card">
                <div className="portal-demo__card-head">
                  <span>Manager usage list</span>
                  <div className="portal-demo__search">
                    <i className="bi bi-search" aria-hidden="true" />
                    <label className="visually-hidden" htmlFor="demo-search">
                      Search managers
                    </label>
                    <input
                      id="demo-search"
                      type="search"
                      value={query}
                      placeholder="Search"
                      onChange={(event) => setQuery(event.target.value)}
                    />
                  </div>
                </div>
                <div className="portal-demo__table-wrap">
                  <table className="portal-demo__table">
                    <thead>
                      <tr>
                        <th scope="col">Manager</th>
                        <th scope="col">Limit</th>
                        <th scope="col">Used</th>
                        <th scope="col">Remaining</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredManagers.map((item) => (
                        <tr
                          key={item.name}
                          className={managers.indexOf(item) === selected ? "is-selected" : ""}
                          tabIndex={0}
                          aria-label={`Select ${item.name}`}
                          onClick={() => setSelected(managers.indexOf(item))}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setSelected(managers.indexOf(item));
                            }
                          }}
                        >
                          <td>
                            <strong>{item.name}</strong>
                            <span>{item.email}</span>
                          </td>
                          <td>{item.limit}</td>
                          <td>{item.used}</td>
                          <td>
                            <span className={item.limit - item.used === 0 ? "portal-demo__flag is-danger" : "portal-demo__flag"}>
                              {item.limit - item.used}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredManagers.length === 0 && (
                    <p className="portal-demo__empty">No managers match that search.</p>
                  )}
                </div>
                <p className="portal-demo__foot">Showing {filteredManagers.length} result{filteredManagers.length === 1 ? "" : "s"} · sample data</p>
              </div>
            </>
          )}

          {role === "manager" && (
            <>
              <div className="portal-demo__stats">
                <div>
                  <span>Team users</span>
                  <strong>04</strong>
                  <em>Limit 04</em>
                </div>
                <div>
                  <span>Photos</span>
                  <strong>318</strong>
                  <em>+24 today</em>
                </div>
                <div>
                  <span>Pending</span>
                  <strong>07</strong>
                  <em>Needs review</em>
                </div>
              </div>

              <div className="portal-demo__grid">
                <div className="portal-demo__card">
                  <div className="portal-demo__card-head">
                    <span>Team capacity</span>
                    <span className="portal-demo__flag is-danger">Limit reached</span>
                  </div>
                  <div className="meter">
                    <span className="meter__fill" style={{ width: "100%" }} />
                  </div>
                  <p className="portal-demo__hint" style={{ marginTop: "14px" }}>
                    All four seats are assigned. Creating another user stays blocked until the admin
                    raises the allowance.
                  </p>
                </div>
                <div className="portal-demo__card">
                  <div className="portal-demo__card-head">
                    <span>Group scope</span>
                    <span className="portal-demo__flag">Own team</span>
                  </div>
                  <p className="portal-demo__hint" style={{ marginTop: 0 }}>
                    Only uploads from this team appear in the manager workspace. Other managers'
                    panels are never rendered.
                  </p>
                </div>
              </div>

              <div className="portal-demo__card">
                <div className="portal-demo__card-head">
                  <span>Assigned team</span>
                </div>
                <div className="portal-demo__table-wrap">
                  <table className="portal-demo__table">
                    <thead>
                      <tr>
                        <th scope="col">User</th>
                        <th scope="col">Photos</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamSeed.map((item) => (
                        <tr key={item.email}>
                          <td>
                            <strong>{item.name}</strong>
                            <span>{item.email}</span>
                          </td>
                          <td>{item.photos}</td>
                          <td>
                            <span className={item.status === "Review" ? "portal-demo__flag is-warn" : "portal-demo__flag"}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {role === "user" && (
            <>
              <div className="portal-demo__stats">
                <div>
                  <span>Documents</span>
                  <strong>142</strong>
                  <em>+12 this week</em>
                </div>
                <div>
                  <span>Folders</span>
                  <strong>09</strong>
                  <em>2 shared</em>
                </div>
                <div>
                  <span>Storage</span>
                  <strong>68%</strong>
                  <em>Of 2 GB</em>
                </div>
              </div>

              <div className="portal-demo__card">
                <div className="portal-demo__card-head">
                  <span>Recent documents</span>
                  <span className="portal-demo__flag">App only</span>
                </div>
                <div className="portal-demo__docs">
                  {userDocs.map((doc) => (
                    <div key={doc.name} className="portal-demo__doc">
                      <i className="bi bi-file-earmark-pdf" aria-hidden="true" />
                      <span>
                        <strong>{doc.name}</strong>
                        <small>{doc.folder}</small>
                      </span>
                      <em>{doc.size}</em>
                    </div>
                  ))}
                </div>
                <p className="portal-demo__foot">
                  Users have no portal access — this view mirrors the mobile app's document list.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
