import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

// Padajući meni prijavljenog korisnika
const AccountMenu = () => {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);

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
                <span className="account-name">{user.name}</span> ▾
            </button>

            {open && (
                <div className="account-menu" onClick={() => setOpen(false)}>
                    <NavLink to="/nalog">Moj nalog</NavLink>
                    <NavLink to="/sacuvani">Sačuvani oglasi</NavLink>
                    <NavLink to="/narudzbine">Moje narudžbine</NavLink>

                    <p>Prodaja</p>
                    <NavLink to="/moji-oglasi">Moji oglasi</NavLink>
                    <NavLink to="/primljene-narudzbine">Primljene narudžbine</NavLink>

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
