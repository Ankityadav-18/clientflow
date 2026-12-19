import { useState } from "react";
import { login } from "./services/api";
import CustomersPage from "./pages/CustomersPage";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(email, password);
      setToken(data.access_token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (token) {
  return <CustomersPage token={token} onLogout={() => setToken(null)} />;
}

  return (
    <main style={styles.page}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h1 style={styles.title}>ClientFlow Login</h1>

        <label style={styles.label}>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
        </label>

        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: "24px",
  },
  card: {
    width: "100%",
    maxWidth: "380px",
    padding: "32px",
    borderRadius: "16px",
    background: "var(--card)",
    border: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  title: { margin: 0, fontSize: "24px", fontWeight: 600 },
  muted: { color: "var(--muted)" },
  label: { display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--muted)" },
  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--text)",
    fontSize: "15px",
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "var(--accent)",
    color: "#111",
    fontWeight: 600,
    fontSize: "15px",
    cursor: "pointer",
  },
  error: { color: "#f87171", margin: 0, fontSize: "14px" },
};