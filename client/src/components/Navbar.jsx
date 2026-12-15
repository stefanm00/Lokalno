import { Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
    const { user, loading, logout } = useAuth();
    const { items } = useCart();

    return (
        <header className="navbar">
            <div className="container">
                <Link to="/" className="logo">Lokalno</Link>

                <nav>
                    <Link to="/prodavnica">Prodavnica</Link>
                    <Link to="/mapa">Mapa</Link>
                    <Link to="/o-sajtu">O sajtu</Link>

                    {!loading && (
                        user ? (
                            <>
                                <Link to="/sacuvani">Sačuvani</Link>
                                <Link to="/korpa">Korpa{items.length > 0 && ` (${items.length})`}</Link>
                                <Link to="/narudzbine">Narudžbine</Link>
                                <Link to="/primljene-narudzbine">Primljene</Link>
                                <Link to="/moji-oglasi">Moji oglasi</Link>
                                {user.role === "admin" && <Link to="/admin">Admin</Link>}
                                <Link to="/nalog">{user.name}</Link>
                                <button type="button" className="secondary" onClick={logout}>
                                    Odjavi se
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/prijava">Prijava</Link>
                                <Link to="/registracija">Registracija</Link>
                            </>
                        )
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
