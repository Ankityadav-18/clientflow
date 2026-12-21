import { useEffect, useState } from "react";
import CustomerForm from "./CustomerForm";
import ThemeToggle from "./ThemeToggle";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function CustomersPage({ token, onLogout }) {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const query = search ? `?search=${encodeURIComponent(search)}` : "";

    setLoading(true);
    fetch(`${API_BASE_URL}/api/customers${query}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 401) {
          onLogout();
          return;
        }
        if (!response.ok) {
          throw new Error(`Failed to load customers (code ${response.status})`);
        }
        setCustomers(await response.json());
        setError("");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [search, token, onLogout, reloadKey]);

  async function handleDelete(customerId, customerName) {
    const confirmed = window.confirm(`Are you sure you want to delete ${customerName}?`);
    if (!confirmed) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/customers/${customerId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        throw new Error(`Failed to delete customer (code ${response.status})`);
      }
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className={dark ? "cf-dark" : "cf-light"}>
      <main style={styles.page}>
        <header style={styles.header}>
          <h1 style={styles.title}>Customers</h1>
          <div style={styles.headerButtons}>
            <button
              onClick={() => {
                setEditingCustomer(null);
                setShowForm(!showForm);
              }}
              style={showForm ? styles.closeButton : styles.logout}
            >
              {showForm ? "✕" : "+ New customer"}
            </button>
            <button onClick={onLogout} style={styles.logout}>Logout</button>
            <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
          </div>
        </header>

        {(showForm || editingCustomer) && (
          <CustomerForm
            token={token}
            customer={editingCustomer}
            onSaved={() => {
              setShowForm(false);
              setEditingCustomer(null);
              setReloadKey((k) => k + 1);
            }}
            onCancel={() => {
              setShowForm(false);
              setEditingCustomer(null);
            }}
          />
        )}

        <input
          type="search"
          placeholder="Search by name, company or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        {error && <p style={styles.error}>{error}</p>}
        {loading && <p style={styles.muted}>Loading...</p>}

        {!loading && !error && customers.length === 0 && (
          <p style={styles.muted}>No customers found.</p>
        )}

        {customers.length > 0 && (
          <div style={styles.tableWrap}>
            <div style={styles.tableHead}>
              <span>Name</span>
              <span>Company</span>
              <span>Email</span>
              <span>Status</span>
              <span style={{ textAlign: "right" }}>Actions</span>
            </div>

            {customers.map((c) => (
              <div key={c.id} style={styles.tableRow}>
                <span style={{ fontWeight: 600 }}>{c.full_name}</span>
                <span style={styles.muted}>{c.company_name || "—"}</span>
                <span style={styles.muted}>{c.email || "—"}</span>
                <span>
                  <span style={styles.statusBadge}>{c.status}</span>
                </span>
                <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setEditingCustomer(c);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    style={styles.editButton}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.id, c.full_name)}
                    style={styles.deleteButton}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", padding: "32px", maxWidth: "1000px", margin: "0 auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" },
  headerButtons: { display: "flex", gap: "12px", alignItems: "center" },
  title: { margin: 0, fontSize: "24px", fontWeight: 600 },
  logout: {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--text)",
    cursor: "pointer",
  },
  closeButton: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--text)",
    cursor: "pointer",
    fontSize: "16px",
    lineHeight: 1,
  },
  search: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--text)",
    fontSize: "15px",
    marginBottom: "20px",
  },
  muted: { color: "var(--muted)", fontSize: "14px" },
  error: { color: "#f87171" },
  tableWrap: {
    border: "1px solid var(--border)",
    borderRadius: "14px",
    overflow: "hidden",
    background: "var(--card)",
  },
  tableHead: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 2fr 1fr 1.4fr",
    padding: "12px 18px",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "var(--muted)",
    borderBottom: "1px solid var(--border)",
  },
  tableRow: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 2fr 1fr 1.4fr",
    alignItems: "center",
    padding: "14px 18px",
    fontSize: "14px",
    borderBottom: "1px solid var(--border)",
  },
  statusBadge: {
    padding: "3px 10px",
    borderRadius: "999px",
    background: "rgba(16, 185, 129, 0.15)",
    color: "#34d399",
    fontSize: "12px",
  },
  editButton: {
    padding: "6px 12px",
    borderRadius: "8px",
    border: "1px solid var(--muted)",
    background: "transparent",
    color: "var(--text)",
    cursor: "pointer",
    fontSize: "13px",
    whiteSpace: "nowrap",
  },
  deleteButton: {
    padding: "6px 12px",
    borderRadius: "8px",
    border: "1px solid #f87171",
    background: "transparent",
    color: "#f87171",
    cursor: "pointer",
    fontSize: "13px",
    whiteSpace: "nowrap",
  },
};