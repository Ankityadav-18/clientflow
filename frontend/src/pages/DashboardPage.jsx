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

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Dashboard</h2>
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
    </div>
  );
}