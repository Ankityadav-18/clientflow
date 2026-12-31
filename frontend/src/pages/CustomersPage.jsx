import { useEffect, useState } from "react";
import CustomerForm from "./CustomerForm";
import ThemeToggle from "./ThemeToggle";
import CustomersTable from "./CustomersTable";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function CustomersPage({ token, onLogout }) {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const LIMIT = 10; // Ek page par kitne customers dikhane hain (test karne ke liye 2 ya 3 bhi rakh sakte ho)
  const [page, setPage] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [editingCustomer, setEditingCustomer] = useState(null);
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
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    params.append("skip", String(page * LIMIT));
    params.append("limit", String(LIMIT));
    const query = `?${params.toString()}`;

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
      } )
      
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [search, token, onLogout, reloadKey, page]);
  return (
    <div className={dark ? "cf-dark" : "cf-light"}>
      <main style={styles.page}> 
        <header style={styles.header}>
          <h1 style={styles.title}>Customers</h1>
          <div style={styles.headerButtons}>
            <button
              onClick={() => setShowForm(!showForm)}
              style={showForm ? styles.closeButton : styles.logout}
              aria-label={showForm ? "Close form" : "Add new customer"}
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
         onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
        />

        {error && <p style={styles.error}>{error}</p>}
        {loading && <p style={styles.muted}>Loading...</p>}

        

       {!error && (
  <>
    <CustomersTable
      customers={customers}
      isLoading={loading}
      onEdit={(c) => {
        setShowForm(false);
        setEditingCustomer(c);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      onDelete={(c) => handleDelete(c.id, c.full_name)}
    />

    <div className="pagination">
      <button
        type="button"
        className="btn-action"
        onClick={() => setPage((p) => Math.max(0, p - 1))}
        disabled={page === 0 || loading}
      >
        Previous
      </button>
      <span className="pagination-info">Page {page + 1}</span>
      <button
        type="button"
        className="btn-action"
        onClick={() => setPage((p) => p + 1)}
        disabled={customers.length < LIMIT || loading}
      >
        Next
      </button>
    </div>
  </>
)}
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", padding: "32px", maxWidth: "900px", margin: "0 auto" },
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
  list: { display: "flex", flexDirection: "column", gap: "10px" },
  row: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr 1fr auto",
    gap: "12px",
    alignItems: "center",
    padding: "16px",
    borderRadius: "12px",
    background: "var(--card)",
    border: "1px solid var(--border)",
  },
  muted: { color: "var(--muted)", fontSize: "14px" },
  error: { color: "#f87171" },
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
};