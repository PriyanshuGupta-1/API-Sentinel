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
const handleLogin = async () => {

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

        const response = await api.post("/auth/login", {
            email,
            password,
        });

        localStorage.setItem("token", response.data.token);

        navigate("/dashboard");

    } catch (err) {

        setError(
            err.response?.data?.message || "Invalid Email or Password"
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
                    Login
                </h2>

                {error && (
                    <p
                        style={{
                            color: "red",
                            marginBottom: "15px",
                        }}
                    >
                        {error}
                    </p>
                )}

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
                    onClick={handleLogin}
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
                    {loading ? "Logging In..." : "Login"}
                </button>

                <p
                    style={{
                        marginTop: "15px",
                        textAlign: "center",
                        fontSize: "14px",
                    }}
                >
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        style={{
                            color: "#2d3748",
                            textDecoration: "none",
                        }}
                    >
                        Register
                    </Link>
                </p>
            </div>
        </>
    );
}

export default Login;