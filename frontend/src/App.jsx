import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddMonitor from "./pages/AddMonitor";
import Analytics from "./pages/Analytics";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-monitor"
                    element={
                        <ProtectedRoute>
                            <AddMonitor />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-monitor/:id"
                    element={
                        <ProtectedRoute>
                            <AddMonitor />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/analytics/:id"
                    element={
                        <ProtectedRoute>
                            <Analytics />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;