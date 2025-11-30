import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import WelcomePage from "./pages/WelcomePage";
import MonitoringSuhu from "./pages/Dashboard.jsx";
import MonitoringJaringan from "./pages/DashboardMikrotik";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Welcome Page (Protected) */}
        <Route
          path="/welcomepage"
          element={
            <ProtectedRoute>
              <WelcomePage />
            </ProtectedRoute>
          }
        />

        {/* Halaman Monitoring (Protected) */}
        <Route
          path="/monitoring-suhu"
          element={
            <ProtectedRoute>
              <MonitoringSuhu />
            </ProtectedRoute>
          }
        />

        <Route
          path="/monitoring-jaringan"
          element={
            <ProtectedRoute>
              <MonitoringJaringan />
            </ProtectedRoute>
          }
        />

        {/* Default Redirect */}
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
