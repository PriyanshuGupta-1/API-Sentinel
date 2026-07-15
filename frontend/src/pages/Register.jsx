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

const handleRegister = async () => {

    if (!name.trim()) {
        setError("Name is required");
        return;
    }

    if (!email.trim()) {
        setError("Email is required");
        return;
    }

    if (!password.trim()) {
        setError("Password is required");
        return;
    }

    if (password.length < 6) {
        setError("Password should be at least 6 characters");
        return;
    }

    setError("");
    setSuccess("");
    setLoading(true);

    try {

        await api.post("/auth/register", {
            name,
            email,
            password,
        });

        setSuccess("Registration Successful!");

        setTimeout(() => {
            navigate("/");
        }, 1500);

    } catch (err) {

        setError(
            err.response?.data?.message || "Registration Failed"
        );

    } finally {

        setLoading(false);

    }

};

    return (
        <>
            <Navbar />

            <div
                style={{
                    width: "330px",
                    margin: "50px auto",
                    padding: "20px",
                    border: "1px solid #d1d5db",
                    borderRadius: "5px",
                }}
            >
                <h2
                    style={{
                        marginBottom: "20px",
                        color: "#2d3748",
                    }}
                >
                    Register
                </h2>

                {success && (
                    <p
                        style={{
                            color: "green",
                            marginBottom: "10px",
                        }}
                    >
                        {success}
                    </p>
                )}

                {error && (
                    <p
                        style={{
                            color: "red",
                            marginBottom: "10px",
                        }}
                    >
                        {error}
                    </p>
                )}

                <div style={{ marginBottom: "15px" }}>
                    <label>Name</label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px",
                            border: "1px solid #ccc",
                            borderRadius: "4px",
                            boxSizing: "border-box",
                        }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px",
                            border: "1px solid #ccc",
                            borderRadius: "4px",
                            boxSizing: "border-box",
                        }}
                    />
                </div>

                <div style={{ marginBottom: "18px" }}>
                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px",
                            border: "1px solid #ccc",
                            borderRadius: "4px",
                            boxSizing: "border-box",
                        }}
                    />
                </div>

                <button
                    onClick={handleRegister}
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "9px",
                        backgroundColor: "#2d3748",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                    }}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p
                    style={{
                        marginTop: "15px",
                        textAlign: "center",
                        fontSize: "14px",
                    }}
                >
                    Already have an account?{" "}
                    <Link
                        to="/"
                        style={{
                            color: "#2d3748",
                            textDecoration: "none",
                        }}
                    >
                        Login
                    </Link>
                </p>
            </div>
        </>
    );
}

export default Register;