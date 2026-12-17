import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!password.trim()) {
      setError("Password is required");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", response.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-full">
        <section className="auth-showcase">
          <span className="eyebrow">Real-time API Observability</span>
          <h1 className="showcase-title">
            Keep every API endpoint healthy and fast.
          </h1>
          <p className="showcase-text">
            Monitor uptime, measure response latency, and catch downtime automatically with scheduled background health checks.
          </p>

          <div className="showcase-visual-wrap">
            <svg className="showcase-svg" viewBox="0 0 520 230" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="10" width="470" height="205" rx="16" fill="#FFFFFF" stroke="#E5DFD3" strokeWidth="2" />
              <circle cx="30" cy="32" r="5" fill="#C85A32" />
              <circle cx="46" cy="32" r="5" fill="#E5DFD3" />
              <circle cx="62" cy="32" r="5" fill="#1F7A4C" />
              <rect x="24" y="54" width="135" height="54" rx="10" fill="#FAF7F2" stroke="#E5DFD3" />
              <text x="36" y="74" fill="#5C6675" fontSize="11" fontFamily="sans-serif">Global Uptime</text>
              <text x="36" y="96" fill="#1F7A4C" fontSize="19" fontWeight="700" fontFamily="sans-serif">99.98%</text>

              <rect x="172" y="54" width="135" height="54" rx="10" fill="#FAF7F2" stroke="#E5DFD3" />
              <text x="184" y="74" fill="#5C6675" fontSize="11" fontFamily="sans-serif">Avg Latency</text>
              <text x="184" y="96" fill="#1E3A5F" fontSize="19" fontWeight="700" fontFamily="sans-serif">118 ms</text>

              <rect x="320" y="54" width="138" height="54" rx="10" fill="#FDF1EC" stroke="#F4D2C6" />
              <text x="332" y="74" fill="#5C6675" fontSize="11" fontFamily="sans-serif">Active Checks</text>
              <text x="332" y="96" fill="#C85A32" fontSize="19" fontWeight="700" fontFamily="sans-serif">24 / 7</text>

              <rect x="24" y="122" width="434" height="76" rx="10" fill="#FAF7F2" stroke="#E5DFD3" />
              <polyline
                points="42,176 92,162 142,168 192,146 242,154 292,138 342,145 392,135 440,140"
                stroke="#1E3A5F"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="192" cy="146" r="4.5" fill="#C85A32" />
              <circle cx="292" cy="138" r="4.5" fill="#1F7A4C" />
              <circle cx="440" cy="140" r="4.5" fill="#1F7A4C" />

              <rect x="366" y="168" width="144" height="44" rx="10" fill="#1E3A5F" />
              <circle cx="386" cy="190" r="5" fill="#4ADE80" />
              <text x="398" y="194" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">200 OK · 98ms</text>
            </svg>
          </div>

          <div className="feature-strip">
            <div className="feature-chip">
              <span className="feature-chip-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15 15" />
                </svg>
              </span>
              <h4>Cron Checks</h4>
              <p>Automated pings on your chosen interval.</p>
            </div>

            <div className="feature-chip">
              <span className="feature-chip-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </span>
              <h4>Latency Stats</h4>
              <p>Track average response times cleanly.</p>
            </div>

            <div className="feature-chip">
              <span className="feature-chip-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <h4>JWT Secured</h4>
              <p>Private workspace for your endpoints.</p>
            </div>
          </div>
        </section>

        <section className="auth-panel">
          <form className="auth-form-box" onSubmit={handleLogin}>
            <h2 className="page-title">Welcome back</h2>
            <p className="page-subtitle" style={{ marginBottom: "26px" }}>
              Sign in to access your API Sentinel dashboard.
            </p>

            {error && <div className="alert-error">{error}</div>}

            <div className="field-group">
              <label className="field-label" htmlFor="login-email">Email</label>
              <input
                id="login-email"
                className="input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="login-password">Password</label>
              <input
                id="login-password"
                className="input"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? "Logging In..." : "Login"}
            </button>

            <p className="auth-footer">
              Don&apos;t have an account? <Link to="/register">Register</Link>
            </p>
          </form>
        </section>
      </div>
    </>
  );
}

export default Login;