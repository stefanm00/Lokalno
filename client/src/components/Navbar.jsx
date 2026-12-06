import { Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
    const { user, loading, logout } = useAuth();

    return (
        <header className="navbar">
            <div className="container">
                <Link to="/" className="logo">Lokalno</Link>

                <nav>
                    <Link to="/mapa">Mapa</Link>

                    {!loading && (
                        user ? (
                            <>
                                <Link to="/sacuvani">Sačuvani</Link>
                                <Link to="/moji-oglasi">Moji oglasi</Link>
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
