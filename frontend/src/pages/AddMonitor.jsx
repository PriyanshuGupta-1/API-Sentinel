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

    const handleSubmit = async () => {

        try {

            if (isEdit) {

                await api.patch(
                    `/monitors/${id}`,
                    {
                        name,
                        url,
                        method,
                        expectedStatus,
                        interval,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                alert("Monitor Updated Successfully");

            } else {

                await api.post(
                    "/monitors",
                    {
                        name,
                        url,
                        method,
                        expectedStatus,
                        interval,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                alert("Monitor Added Successfully");

            }

            navigate("/dashboard");

        } catch (err) {

            alert(err.response?.data?.message || err.message);

        }

    };

    return (
        <>
            <Navbar />

            <div
                style={{
                    width: "420px",
                    margin: "30px auto",
                    border: "1px solid #ccc",
                    padding: "20px",
                    borderRadius: "5px",
                }}
            >

                <h2>

                    {isEdit ? "Edit Monitor" : "Add Monitor"}

                </h2>

                <input
                    placeholder="Monitor Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                        width: "100%",
                        marginBottom: "12px",
                        padding: "8px",
                    }}
                />

                <input
                    placeholder="URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    style={{
                        width: "100%",
                        marginBottom: "12px",
                        padding: "8px",
                    }}
                />

                <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    style={{
                        width: "100%",
                        marginBottom: "12px",
                        padding: "8px",
                    }}
                >
                    <option>GET</option>
                    <option>POST</option>
                    <option>PUT</option>
                    <option>PATCH</option>
                    <option>DELETE</option>
                </select>

                <input
                    type="number"
                    value={expectedStatus}
                    onChange={(e) => setExpectedStatus(Number(e.target.value))}
                    style={{
                        width: "100%",
                        marginBottom: "12px",
                        padding: "8px",
                    }}
                />

                <input
                    type="number"
                    value={interval}
                    onChange={(e) => setInterval(Number(e.target.value))}
                    style={{
                        width: "100%",
                        marginBottom: "12px",
                        padding: "8px",
                    }}
                />

                <button
                    onClick={handleSubmit}
                    style={{
                        width: "100%",
                        padding: "10px",
                        cursor: "pointer",
                    }}
                >

                    {isEdit ? "Update Monitor" : "Add Monitor"}

                </button>

            </div>
        </>
    );
}

export default AddMonitor;