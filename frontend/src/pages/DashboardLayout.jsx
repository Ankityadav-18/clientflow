export default function DashboardLayout({ activePage, onNavigate, userName, onLogout, children }) {
  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: "⌂" },
    { key: "clients", label: "Clients", icon: "👥" },
    { key: "tasks", label: "Tasks", icon: "✓" },
    { key: "projects", label: "Projects", icon: "▤" },
    { key: "settings", label: "Settings", icon: "⚙" },
  ];

  return (
    <div className="dash-shell">
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <div className="dash-logo-icon">∞</div>
          <div>
            <div className="dash-logo-title">ClientFlow</div>
            <div className="dash-logo-sub">CRM & Business Hub</div>
          </div>
        </div>

        <nav className="dash-nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`dash-nav-item ${activePage === item.key ? "active" : ""}`}
              onClick={() => onNavigate(item.key)}
            >
              <span className="dash-nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="dash-upgrade">
          <strong>Grow smarter</strong>
          <p>Manage clients, track growth.</p>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <input className="dash-search" type="search" placeholder="Search clients..." />
          <div className="dash-user">
            <span className="dash-bell">🔔</span>
            <span>{userName || "User"}</span>
            <button className="dash-logout" onClick={onLogout}>Logout</button>
          </div>
        </header>

        <div className="dash-content">{children}</div>
      </div>
    </div>
  );
}