import React from "react";

export default function CustomersTable({
  customers = [],
  onEdit,
  onDelete,
  isLoading = false,
}) {
  // Crash-proof safety: ensure customers is always an array
  const safeCustomers = Array.isArray(customers) ? customers : [];

  const getStatusClass = (status) => {
    const normalized = String(status || "active").toLowerCase();
    if (normalized === "active") return "status-badge status-active";
    if (normalized === "inactive") return "status-badge status-inactive";
    return "status-badge status-pending";
  };

  if (isLoading) {
    return (
      <div className="table-state">
        <p>Loading customers...</p>
      </div>
    );
  }

  if (safeCustomers.length === 0) {
    return (
      <div className="table-state">
        <p>No customers found.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="customers-table">
        <thead>
          <tr>
            <th>NAME</th>
            <th>COMPANY</th>
            <th>EMAIL</th>
            <th>STATUS</th>
            <th className="actions-col">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {safeCustomers.map((customer, index) => {
            const id = customer?.id ?? index;
            const name = customer?.full_name || "Unnamed";
            const company = customer?.company_name || "—";
            const email = customer?.email || "—";
            const status = customer?.status || "Active";

            return (
              <tr key={id}>
                <td className="cell-name">{name}</td>
                <td className="cell-company">{company}</td>
                <td className="cell-email">{email}</td>
                <td>
                  <span className={getStatusClass(status)}>
                    {String(status).charAt(0).toUpperCase() +
                      String(status).slice(1)}
                  </span>
                </td>
                <td className="cell-actions">
                  <button
                    type="button"
                    className="btn-action btn-edit"
                    onClick={() => onEdit && onEdit(customer)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-action btn-delete"
                    onClick={() => onDelete && onDelete(customer)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}