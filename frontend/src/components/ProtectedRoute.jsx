import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

    const token = localStorage.getItem("token");

    console.log("ProtectedRoute Token:", token);

    if (!token) {
        console.log("Redirecting to Login...");
        return <Navigate to="/" replace />;
    }

    console.log("Access Granted");

    return children;
}

export default ProtectedRoute;