import { Link, NavLink } from "react-router";
import AccountMenu from "./AccountMenu.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
    const { user, loading } = useAuth();
    const { items } = useCart();

    return (
        <header className="navbar">
            <div className="container">
                <Link to="/" className="logo">Lokalno</Link>

                <nav>
                    <NavLink to="/prodavnica">Prodavnica</NavLink>
                    <NavLink to="/mapa">Mapa</NavLink>
                    <NavLink to="/o-sajtu">O sajtu</NavLink>

                    {!loading && (
                        user ? (
                            <>
                                <NavLink to="/korpa">Korpa{items.length > 0 && ` (${items.length})`}</NavLink>
                                <AccountMenu />
                            </>
                        ) : (
                            <>
                                <NavLink to="/prijava">Prijava</NavLink>
                                <NavLink to="/registracija">Registracija</NavLink>
                            </>
                        )
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
