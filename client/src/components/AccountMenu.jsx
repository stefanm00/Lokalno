import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";

// Padajući meni prijavljenog korisnika
const AccountMenu = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const [pendingCount, setPendingCount] = useState(0);
    const menuRef = useRef(null);

    // Broj narudžbina na čekanju -> pri promeni stranice i posle akcije na narudžbini
    useEffect(() => {
        const controller = new AbortController();

        const loadCount = () => {
            apiRequest("/api/orders/received/count", { signal: controller.signal })
                .then((data) => setPendingCount(data.count))
                .catch(() => {}); // broj nije bitan, greška se ne prikazuje
        };

        loadCount();
        window.addEventListener("orders-changed", loadCount);

        return () => {
            controller.abort();
            window.removeEventListener("orders-changed", loadCount);
        };
    }, [location.pathname]);

    // Zatvaranje na klik van menija ili taster Escape
    useEffect(() => {
        if (!open) return;

        const handleClick = (event) => {
            if (!menuRef.current.contains(event.target)) setOpen(false);
        };
        const handleKey = (event) => {
            if (event.key === "Escape") setOpen(false);
        };

        document.addEventListener("mousedown", handleClick);
        document.addEventListener("keydown", handleKey);

        return () => {
            document.removeEventListener("mousedown", handleClick);
            document.removeEventListener("keydown", handleKey);
        };
    }, [open]);

    return (
        <div className="account" ref={menuRef}>
            <button
                type="button"
                className="account-button"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                <span className="account-name">{user.name}</span>
                {pendingCount > 0 && <span className="badge" title="Narudžbine na čekanju">{pendingCount}</span>}
                ▾
            </button>

            {open && (
                <div className="account-menu" onClick={() => setOpen(false)}>
                    <NavLink to="/nalog">Moj nalog</NavLink>
                    <NavLink to="/sacuvani">Sačuvani oglasi</NavLink>
                    <NavLink to="/narudzbine">Moje narudžbine</NavLink>

                    <p>Prodaja</p>
                    <NavLink to="/moji-oglasi">Moji oglasi</NavLink>
                    <NavLink to="/primljene-narudzbine">
                        Primljene narudžbine {pendingCount > 0 && <span className="badge">{pendingCount}</span>}
                    </NavLink>

                    {user.role === "admin" && (
                        <>
                            <p>Admin</p>
                            <NavLink to="/admin">Administracija</NavLink>
                        </>
                    )}

                    <button type="button" onClick={logout}>Odjavi se</button>
                </div>
            )}
        </div>
    );
};

export default AccountMenu;
