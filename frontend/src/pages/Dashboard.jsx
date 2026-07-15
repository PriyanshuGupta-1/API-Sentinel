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

    const getToken = () => {
        return localStorage.getItem("token");
    };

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
        window.location.href = "/";

    };

    if (!dashboard) {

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

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "20px",
                    }}
                >

                    <h2>Dashboard</h2>

                    <button onClick={logout}>
                        Logout
                    </button>

                </div>

                <Link to="/add-monitor">

                    <button
                        style={{
                            marginBottom: "20px",
                        }}
                    >
                        + Add Monitor
                    </button>

                </Link>

                <hr />

                <p>
                    <b>Total Monitors:</b> {dashboard.totalMonitors}
                </p>

                <p>
                    <b>Healthy Monitors:</b> {dashboard.activeMonitors}
                </p>

                <p>
                    <b>Down Monitors:</b> {dashboard.downMonitors}
                </p>

                <p>
                    <b>Average Response Time:</b> {dashboard.averageResponseTime} ms
                </p>

                <p>
                    <b>Overall Uptime:</b> {dashboard.overallUptime}%
                </p>

                <hr style={{ margin: "30px 0" }} />

                <h3>Your Monitors</h3>

                {
                    monitors.length === 0 ?

                        <p>No monitors added yet.</p>

                        :

                        monitors.map((monitor) => (

                            <div
                                key={monitor._id}
                                style={{
                                    border: "1px solid #ccc",
                                    padding: "15px",
                                    marginBottom: "15px",
                                    borderRadius: "5px",
                                }}
                            >

                                <h4>{monitor.name}</h4>

                                <p>{monitor.url}</p>

                                <p>
                                    <b>Method:</b> {monitor.method}
                                </p>

                                <p>
                                    <b>Expected Status:</b> {monitor.expectedStatus}
                                </p>

                                <p>
                                    <b>Interval:</b> {monitor.interval} min
                                </p>

                                <button
                                    onClick={() =>
                                        navigate(`/edit-monitor/${monitor._id}`)
                                    }
                                    style={{
                                        marginRight: "10px",
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        navigate(`/analytics/${monitor._id}`)
                                    }
                                    style={{
                                        marginRight: "10px",
                                    }}
                                >
                                    Analytics
                                </button>

                                <button
                                    onClick={() => deleteMonitor(monitor._id)}
                                >
                                    Delete
                                </button>

                            </div>

                        ))

                }

            </div>
        </>
    );
}

export default Dashboard;