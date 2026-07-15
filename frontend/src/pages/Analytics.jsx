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
                <h2 style={{ padding: "30px" }}>Loading...</h2>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div style={{ padding: "30px" }}>

                <button
                    onClick={() => navigate("/dashboard")}
                    style={{
                        marginBottom: "20px",
                    }}
                >
                    ← Back
                </button>

                <h2>Monitor Analytics</h2>

                <hr />

                <p>
                    <b>Total Checks:</b> {analytics.totalChecks}
                </p>

                <p>
                    <b>Healthy Checks:</b> {analytics.healthyChecks}
                </p>

                <p>
                    <b>Failed Checks:</b> {analytics.failedChecks}
                </p>

                <p>
                    <b>Average Response Time:</b> {analytics.averageResponseTime} ms
                </p>

                <p>
                    <b>Uptime:</b> {analytics.uptime}%
                </p>

                <p>
                    <b>Last Checked:</b>{" "}
                    {new Date(analytics.lastChecked).toLocaleString()}
                </p>

            </div>
        </>
    );
}

export default Analytics;