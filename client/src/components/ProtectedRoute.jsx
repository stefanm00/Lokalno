import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

// Stranice dostupne samo prijavljenim korisnicima (uz admin, samo administratoru)
const ProtectedRoute = ({ admin = false, children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) return <p>Učitavanje...</p>;

    if (!user) {
        // Pamti se tražena stranica da se korisnik posle prijave vrati na nju
        return <Navigate to="/prijava" replace state={{ from: location.pathname }} />;
    }

    // Server svakako proverava ulogu, ovde se samo ne prikazuje stranica
    if (admin && user.role !== "admin") {
        return <p className="error">Ova stranica je dostupna samo administratoru.</p>;
    }

    return children;
};

export default ProtectedRoute;
