import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [monitors, setMonitors] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchMonitors();
  }, []);

  const getToken = () => localStorage.getItem("token");

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/monitors/dashboard", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });
      setDashboard(response.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const fetchMonitors = async () => {
    try {
      const response = await api.get("/monitors", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });
      setMonitors(response.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const deleteMonitor = async (id) => {
    const ok = window.confirm("Delete this monitor?");
    if (!ok) return;

    try {
      await api.delete(`/monitors/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });
      fetchDashboard();
      fetchMonitors();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!dashboard) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <p className="page-subtitle">Loading dashboard...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="page-container">
        <section className="dashboard-hero">
          <div className="hero-content">
            <h2>API Health Overview</h2>
            <p>
              Track all your configured endpoints, monitor live uptime, and inspect response latency in real time.
            </p>
            <div className="hero-actions">
              <Link to="/add-monitor" className="btn btn-accent">
                + Add Monitor
              </Link>
              <button type="button" className="btn btn-ghost-light" onClick={logout}>
                Logout
              </button>
            </div>
          </div>

          <svg className="hero-art" viewBox="0 0 260 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="8" y="10" width="244" height="100" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
            <polyline
              points="26,82 62,70 96,76 130,44 164,58 198,36 234,46"
              stroke="#4ADE80"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="130" cy="44" r="4" fill="#F97316" />
            <circle cx="198" cy="36" r="4" fill="#4ADE80" />
            <text x="26" y="30" fill="#CBD5E1" fontSize="11" fontFamily="sans-serif">System Health Pulse</text>
          </svg>
        </section>

        <section className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Total Monitors</div>
            <div className="kpi-value">{dashboard.totalMonitors}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Healthy Monitors</div>
            <div className="kpi-value ok">{dashboard.activeMonitors}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Down Monitors</div>
            <div className="kpi-value bad">{dashboard.downMonitors}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Avg Response Time</div>
            <div className="kpi-value">{dashboard.averageResponseTime} ms</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Overall Uptime</div>
            <div className="kpi-value">{dashboard.overallUptime}%</div>
          </div>
        </section>

        <div className="section-bar">
          <h3 className="section-heading">Your Monitors ({monitors.length})</h3>
        </div>

        {monitors.length === 0 ? (
          <div className="empty-state">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.5" aria-hidden="true">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
              <polyline points="6 10 9 10 11 7 13 13 15 10 18 10" />
            </svg>
            <p>No monitors added yet. Create one to start tracking uptime.</p>
            <Link to="/add-monitor" className="btn btn-primary btn-sm">
              + Create Your First Monitor
            </Link>
          </div>
        ) : (
          <div className="monitors-grid">
            {monitors.map((monitor) => (
              <article key={monitor._id} className="monitor-card">
                <div>
                  <div className="monitor-top">
                    <div>
                      <h4 className="monitor-name">{monitor.name}</h4>
                      <p className="monitor-url">{monitor.url}</p>
                    </div>
                    <span className="badge">{monitor.method}</span>
                  </div>

                  <div className="monitor-meta" style={{ marginTop: "14px" }}>
                    <span>Expected: <strong>{monitor.expectedStatus}</strong></span>
                    <span>Interval: <strong>{monitor.interval} min</strong></span>
                  </div>
                </div>

                <div className="monitor-actions">
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => navigate(`/edit-monitor/${monitor._id}`)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => navigate(`/analytics/${monitor._id}`)}
                  >
                    Analytics
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteMonitor(monitor._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default Dashboard;