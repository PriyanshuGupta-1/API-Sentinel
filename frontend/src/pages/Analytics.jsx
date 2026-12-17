import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Analytics() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await api.get(`/monitors/${id}/analytics`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAnalytics(response.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  if (!analytics) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <p className="page-subtitle">Loading analytics...</p>
        </div>
      </>
    );
  }

  const uptimePercent = Math.min(100, Math.max(0, Number(analytics.uptime) || 0));

  return (
    <>
      <Navbar />
      <main className="page-container">
        <button
          type="button"
          className="btn btn-sm"
          style={{ marginBottom: "18px" }}
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h2 className="page-title">Monitor Analytics</h2>
        <p className="page-subtitle">Historical health check metrics and latency breakdown</p>

        <section className="uptime-banner">
          <div className="uptime-banner-top">
            <span className="stat-label" style={{ marginBottom: 0 }}>Overall Availability</span>
            <strong style={{ color: "var(--success)", fontSize: "1.15rem" }}>
              {analytics.uptime}%
            </strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${uptimePercent}%` }} />
          </div>
        </section>

        <div className="analytics-grid">
          <div className="stat-box">
            <div className="stat-label">Total Checks</div>
            <div className="stat-value">{analytics.totalChecks}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Healthy Checks</div>
            <div className="stat-value" style={{ color: "var(--success)" }}>
              {analytics.healthyChecks}
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Failed Checks</div>
            <div className="stat-value" style={{ color: "var(--danger)" }}>
              {analytics.failedChecks}
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Average Response Time</div>
            <div className="stat-value">{analytics.averageResponseTime} ms</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Last Checked</div>
            <div className="stat-value" style={{ fontSize: "1rem" }}>
              {analytics.lastChecked
                ? new Date(analytics.lastChecked).toLocaleString()
                : "Not checked yet"}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Analytics;