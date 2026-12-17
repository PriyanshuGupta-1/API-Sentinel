import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name.trim()) return setError("Name is required");
    if (!email.trim()) return setError("Email is required");
    if (!password.trim()) return setError("Password is required");
    if (password.length < 6) return setError("Password should be at least 6 characters");

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const registerRes = await api.post("/auth/register", { name, email, password });

      let token = registerRes.data?.token;

      if (!token) {
        try {
          const loginRes = await api.post("/auth/login", { email, password });
          token = loginRes.data?.token;
        } catch {
          
        }
      }

      if (token) {
        localStorage.setItem("token", token);
        setSuccess("Account created! Opening your dashboard...");
        setTimeout(() => navigate("/dashboard", { replace: true }), 800);
      } else {
        setSuccess("Registration successful! Please log in to continue.");
        setTimeout(() => navigate("/"), 1200);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-full">
        <section className="auth-showcase">
          <span className="eyebrow">Quick Setup</span>
          <h1 className="showcase-title">
            Start monitoring your APIs in under a minute.
          </h1>
          <p className="showcase-text">
            Add your REST endpoints, choose the expected HTTP status and check interval, and let API Sentinel track reliability for you.
          </p>

          <div className="showcase-visual-wrap">
            <svg className="showcase-svg" viewBox="0 0 520 225" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="10" width="500" height="205" rx="16" fill="#FFFFFF" stroke="#E5DFD3" strokeWidth="2" />

              <rect x="26" y="32" width="460" height="46" rx="10" fill="#FAF7F2" stroke="#E5DFD3" />
              <circle cx="48" cy="55" r="6" fill="#1F7A4C" />
              <text x="66" y="59" fill="#1C2430" fontSize="13" fontWeight="600" fontFamily="sans-serif">GET /api/payments/health</text>
              <text x="415" y="59" fill="#1F7A4C" fontSize="12" fontWeight="700" fontFamily="sans-serif">200 OK</text>

              <rect x="26" y="90" width="460" height="46" rx="10" fill="#FAF7F2" stroke="#E5DFD3" />
              <circle cx="48" cy="113" r="6" fill="#1F7A4C" />
              <text x="66" y="117" fill="#1C2430" fontSize="13" fontWeight="600" fontFamily="sans-serif">POST /api/auth/verify</text>
              <text x="415" y="117" fill="#1F7A4C" fontSize="12" fontWeight="700" fontFamily="sans-serif">200 OK</text>

              <rect x="26" y="148" width="460" height="46" rx="10" fill="#FDF1EC" stroke="#F4D2C6" />
              <circle cx="48" cy="171" r="6" fill="#C85A32" />
              <text x="66" y="175" fill="#1C2430" fontSize="13" fontWeight="600" fontFamily="sans-serif">GET /api/webhooks/sync</text>
              <text x="408" y="175" fill="#C85A32" fontSize="12" fontWeight="700" fontFamily="sans-serif">503 ERR</text>
            </svg>
          </div>
        </section>

        <section className="auth-panel">
          <form className="auth-form-box" onSubmit={handleRegister}>
            <h2 className="page-title">Create account</h2>
            <p className="page-subtitle" style={{ marginBottom: "26px" }}>
              Set up your free API Sentinel workspace.
            </p>

            {success && <div className="alert-success">{success}</div>}
            {error && <div className="alert-error">{error}</div>}

            <div className="field-group">
              <label className="field-label" htmlFor="reg-name">Name</label>
              <input
                id="reg-name"
                className="input"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                className="input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                className="input"
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>

            <p className="auth-footer">
              Already have an account? <Link to="/">Login</Link>
            </p>
          </form>
        </section>
      </div>
    </>
  );
}

export default Register;