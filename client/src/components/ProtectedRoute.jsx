import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

// Samo za prijavljene (sa admin samo za administratora)
const ProtectedRoute = ({ admin = false, children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) return <p>Učitavanje...</p>;

    if (!user) {
        // Posle prijave se vraća na ovu stranicu (osim na admin)
        return <Navigate to="/prijava" replace state={admin ? null : { from: location.pathname }} />;
    }

    // Ulogu proverava i server
    if (admin && user.role !== "admin") {
        return <p className="error">Ova stranica je dostupna samo administratoru.</p>;
    }

    return children;
};

export default ProtectedRoute;
