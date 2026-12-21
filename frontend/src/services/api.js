const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
async function readError(response, fallback) {
  const data = await response.json().catch(() => ({}));
  if (typeof data.detail === "string") return data.detail;
  return fallback;
}

export async function login(email, password) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error(await readError(response, "Email or password is incorrect"));
  }

  return response.json();
}

export async function register(fullName, email, password) {
  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ full_name: fullName, email, password }),
  });

  if (!response.ok) {
    throw new Error(await readError(response, "Could not create account. Check your details."));
  }

  return response.json();
}