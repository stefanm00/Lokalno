import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, getToken, removeToken, saveToken, setSessionEndHandler } from "../api.js";

const AuthContext = createContext(null);

// Čuva podatke o prijavljenom korisniku i deli ih celoj aplikaciji
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(() => Boolean(getToken()));

    // Ako postoji sačuvan token, proverava se na serveru
    useEffect(() => {
        if (!getToken()) return;

        const controller = new AbortController();

        apiRequest("/api/auth/me", { signal: controller.signal })
            .then((data) => {
                if (controller.signal.aborted) return;
                setUser(data.user);
                setLoading(false);
            })
            .catch((error) => {
                if (controller.signal.aborted) return;
                // Token se briše samo ako ga je server odbio, ne i kada server ne radi
                if (error.status === 401 || error.status === 403) removeToken();
                setLoading(false);
            });

        return () => controller.abort();
    }, []);

    // Svaki zahtev koji server odbije zbog tokena odjavljuje korisnika
    useEffect(() => {
        setSessionEndHandler(() => {
            removeToken();
            setUser(null);
        });

        return () => setSessionEndHandler(null);
    }, []);

    const authenticate = async (path, values) => {
        const data = await apiRequest(path, { method: "POST", body: JSON.stringify(values) });
        saveToken(data.token);
        setUser(data.user);
    };

    const login = (values) => authenticate("/api/auth/login", values);
    const register = (values) => authenticate("/api/auth/register", values);

    const logout = () => {
        removeToken();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
