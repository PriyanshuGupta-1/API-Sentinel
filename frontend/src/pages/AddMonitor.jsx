import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function AddMonitor() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [expectedStatus, setExpectedStatus] = useState(200);
  const [interval, setInterval] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (isEdit) {
      fetchMonitor();
    }
  }, []);

  const fetchMonitor = async () => {
    try {
      const response = await api.get(`/monitors/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const monitor = response.data;
      setName(monitor.name);
      setUrl(monitor.url);
      setMethod(monitor.method);
      setExpectedStatus(monitor.expectedStatus);
      setInterval(monitor.interval);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        name,
        url,
        method,
        expectedStatus,
        interval,
      };

      if (isEdit) {
        await api.patch(`/monitors/${id}`, payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        alert("Monitor Updated Successfully");
      } else {
        await api.post("/monitors", payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        alert("Monitor Added Successfully");
      }

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="page-container">
        <div style={{ marginBottom: "18px" }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>
        </div>

        <form className="form-card" style={{ margin: "0 auto" }} onSubmit={handleSubmit}>
          <h2 className="page-title" style={{ marginBottom: "18px" }}>
            {isEdit ? "Edit Monitor" : "Add Monitor"}
          </h2>

          <div className="field-group">
            <label className="field-label" htmlFor="mon-name">
              Monitor Name
            </label>
            <input
              id="mon-name"
              className="input"
              placeholder="e.g. Payments API"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="mon-url">
              Endpoint URL
            </label>
            <input
              id="mon-url"
              className="input"
              placeholder="https://api.example.com/health"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="mon-method">
              HTTP Method
            </label>
            <select
              id="mon-method"
              className="select"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>PATCH</option>
              <option>DELETE</option>
            </select>
          </div>

          <div className="form-grid-2">
            <div className="field-group">
              <label className="field-label" htmlFor="mon-status">
                Expected Status
              </label>
              <input
                id="mon-status"
                className="input"
                type="number"
                value={expectedStatus}
                onChange={(e) => setExpectedStatus(Number(e.target.value))}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="mon-interval">
                Interval (min)
              </label>
              <input
                id="mon-interval"
                className="input"
                type="number"
                value={interval}
                onChange={(e) => setInterval(Number(e.target.value))}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={submitting}
          >
            {submitting
              ? "Saving..."
              : isEdit
                ? "Update Monitor"
                : "Add Monitor"}
          </button>
        </form>
      </div>
    </>
  );
}

export default AddMonitor;