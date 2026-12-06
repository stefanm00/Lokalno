import { Navigate, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

// Stranice dostupne samo prijavljenim korisnicima
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) return <p>Učitavanje...</p>;

    if (!user) {
        // Pamti se tražena stranica da se korisnik posle prijave vrati na nju
        return <Navigate to="/prijava" replace state={{ from: location.pathname }} />;
    }

    return children;
};

export default ProtectedRoute;
