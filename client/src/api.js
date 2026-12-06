export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Token se čuva u pregledaču da prijava ostane i posle osvežavanja stranice
const TOKEN_KEY = "token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

// AuthContext ovde postavlja funkciju koja odjavljuje korisnika kada server odbije token
let onSessionEnd = null;
export const setSessionEndHandler = (handler) => {
    onSessionEnd = handler;
};

// Prijava i registracija vraćaju 401 za pogrešne podatke, to nije istek prijave
const AUTH_PATHS = ["/api/auth/login", "/api/auth/register"];

// Zajednička funkcija za sve zahteve ka serveru
export const apiRequest = async (path, options = {}) => {
    const headers = { ...options.headers };
    const token = getToken();

    if (token) headers.Authorization = `Bearer ${token}`;
    if (typeof options.body === "string") headers["Content-Type"] = "application/json";

    let response;

    try {
        response = await fetch(`${API_URL}${path}`, { ...options, headers });
    } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new Error("Server nije dostupan. Proverite da li je pokrenut.");
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(data.message || "Došlo je do greške.");
        error.status = response.status;

        // Istekao token ili blokiran nalog: korisnik se odjavljuje
        const sessionEnded = response.status === 401 || data.code === "ACCOUNT_BLOCKED";
        // Provera tokena sprečava da stari zahtev odjavi korisnika koji se u međuvremenu ponovo prijavio
        const sameSession = token && getToken() === token;
        if (sameSession && sessionEnded && !AUTH_PATHS.includes(path) && onSessionEnd) onSessionEnd();

        throw error;
    }

    return data;
};
