import { useState } from "react";
import "./App.css";
import { login, register } from "./services/api";
import CustomersPage from "./pages/CustomersPage";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";


export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("cf_token"));
  const [activePage, setActivePage] =useState("dashboard");


  const getStrength = () => {
    if (password.length === 0) return "";
    if (password.length < 8) return "Weak";
    if (password.length < 15) return "Medium";
    if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
      return "Strong";
    }
    return "Medium";
  };

  const strength = getStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || (!isLogin && !fullName)) {
      setError("Please fill in all fields.");
      return;
    }

    if (!isLogin && password.length < 15) {
      setError("Password must contain at least 15 characters.");
      return;
    }

    setLoading(true);
    try {
      if (!isLogin) {
        await register(fullName, email, password);
      }
      const data = await login(email, password);
      localStorage.setItem("cf_token", data.access_token);
      setToken(data.access_token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("cf_token");
    setToken(null);
    setPassword("");
  };

  if (token) {
  return (
    <DashboardLayout
      userName="Ankit"
      activePage={activePage}
      onNavigate={setActivePage}
      onLogout={handleLogout}
    >
      {activePage === "dashboard" && <DashboardPage token={token} />}
{activePage === "clients" && (
  <CustomersPage token={token} onLogout={handleLogout} />
)}
{activePage !== "dashboard" && activePage !== "clients" && (
  <p style={{ color: "#a8a29e" }}> Coming soon.</p>
)}
    </DashboardLayout>
  );
}ss

  return (
    <main className="auth-page">
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <section className="auth-card">
        <div className="brand">
          <div className="brand-icon">‹/›</div>
          <div>
            <h2>{isLogin ? "Welcome Back" : "Join ClientFlow"}</h2>
            <p>
              {isLogin
                ? "Login to continue."
                : "Create your account and start managing clients."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full name</label>
              <input
                type="text"
                placeholder="Your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="hello@clientflow.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className={`password-wrapper ${strength.toLowerCase()}`}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "◉" : "◎"}
              </button>
            </div>

            {!isLogin && (
              <div className="strength-info">
                {password.length === 0 ? (
                  <span>15+ characters. A few words work well.</span>
                ) : (
                  <span className={strength.toLowerCase()}>
                    {strength}.{" "}
                    {password.length < 15
                      ? `Add ${15 - password.length} more characters.`
                      : "Good password length."}
                  </span>
                )}
              </div>
            )}
          </div>

          {error && <p style={{ color: "#f87171", fontSize: "14px" }}>{error}</p>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Please wait..." : isLogin ? "Log in" : "Create account"}
          </button>
        </form>

        <div className="switch-auth">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setPassword("");
              setShowPassword(false);
              setError("");
            }}
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </div>
      </section>
    </main>
  );
}