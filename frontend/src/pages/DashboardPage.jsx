import { useEffect, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function DashboardPage({ token }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/dashboard/summary`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`Failed to load stats (code ${res.status})`);
        setStats(await res.json());
      })
      .catch((err) => setError(err.message));
  }, [token]);

  if (error) return <p style={{ color: "#f87171" }}>{error}</p>;
  if (!stats) return <p style={{ color: "#a8a29e" }}>Loading...</p>;

  const cards = [
    { label: "Total Customers", value: stats.total_customers },
    { label: "Active Customers", value: stats.active_customers },
  ];

  const recentCustomers = stats.recent_customers || [];

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Dashboard</h2>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
        {cards.map((c) => (
          <div
            key={c.label}
            style={{
              padding: "24px",
              borderRadius: "16px",
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <div style={{ color: "var(--muted)", fontSize: "14px" }}>{c.label}</div>
            <div style={{ fontSize: "36px", fontWeight: 700, marginTop: "8px" }}>{c.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Customers Section */}
      <div
        style={{
          marginTop: "24px",
          padding: "24px",
          borderRadius: "16px",
          background: "var(--card)",
          border: "1px solid var(--border)",
        }}
      >
        <h3 style={{ margin: "0 0 16px 0", fontSize: "16px", fontWeight: 600 }}>
          Recent Customers
        </h3>

        {recentCustomers.length === 0 ? (
          <p style={{ color: "var(--muted)", fontSize: "14px", margin: 0 }}>
            No customers added yet.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {recentCustomers.map((customer, index) => (
              <div
                key={customer.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom:
                    index !== recentCustomers.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <div>
                  <div style={{ fontWeight: 500, fontSize: "15px" }}>{customer.name}</div>
                  <div style={{ color: "var(--muted)", fontSize: "13px", marginTop: "2px" }}>
                    {customer.email || customer.phone || "No contact info"}
                  </div>
                </div>

                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: "999px",
                    textTransform: "capitalize",
                    background:
                      customer.status === "active"
                        ? "rgba(34, 197, 94, 0.15)"
                        : "rgba(168, 162, 158, 0.15)",
                    color: customer.status === "active" ? "#4ade80" : "var(--muted)",
                  }}
                >
                  {customer.status || "inactive"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}