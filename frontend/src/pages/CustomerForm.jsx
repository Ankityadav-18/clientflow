
import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function CustomerForm({ token, customer, onSaved, onCancel }) {
  const [form, setForm] = useState({
    full_name: customer?.full_name || "",
    company_name: customer?.company_name || "",
    email: customer?.email || "",
    phone: customer?.phone || "",
    industry: customer?.industry || "",
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        value.trim() === "" ? null : value.trim(),
      ])
    );

    const isEditing = Boolean(customer?.id);

    try {
      const response = await fetch(
        isEditing
          ? `${API_BASE_URL}/api/customers/${customer.id}`
          : `${API_BASE_URL}/api/customers`,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.detail || `Customer save failed (code ${response.status})`
        );
      }

      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.title}>
        {customer ? "Edit customer" : "New customer"}
      </h2>

      <label style={styles.label}>
        Full name *
        <input
          name="full_name"
          value={form.full_name}
          onChange={handleChange}
          required
          minLength={2}
          style={styles.input}
        />
      </label>

      <label style={styles.label}>
        Company
        <input
          name="company_name"
          value={form.company_name}
          onChange={handleChange}
          style={styles.input}
        />
      </label>

      <label style={styles.label}>
        Email
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />
      </label>

      <label style={styles.label}>
        Phone
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          style={styles.input}
        />
      </label>

      <label style={styles.label}>
        Industry
        <input
          name="industry"
          value={form.industry}
          onChange={handleChange}
          style={styles.input}
        />
      </label>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.actions}>
        <button type="button" onClick={onCancel} style={styles.cancel}>
          Cancel
        </button>

        <button type="submit" disabled={saving} style={styles.submit}>
          {saving ? "Saving..." : customer ? "Update customer" : "Save customer"}
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    padding: "24px",
    borderRadius: "16px",
    background: "var(--card)",
    border: "1px solid var(--border)",
    marginBottom: "24px",
  },
  title: { margin: 0, fontSize: "20px", fontWeight: 600 },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "14px",
    color: "var(--muted)",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--text)",
    fontSize: "15px",
  },
  actions: {
    display: "flex",
    gap: "12px",
    justifyContent: "flex-end",
  },
  cancel: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--text)",
    cursor: "pointer",
  },
  submit: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    background: "var(--accent)",
    color: "#111",
    fontWeight: 600,
    cursor: "pointer",
  },
  error: { color: "#f87171", margin: 0, fontSize: "14px" },
};
