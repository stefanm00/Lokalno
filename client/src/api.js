export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Zajednička funkcija za sve zahteve ka serveru
export const apiRequest = async (path, options) => {
    let response;

    try {
        response = await fetch(`${API_URL}${path}`, options);
    } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new Error("Server nije dostupan. Proverite da li je pokrenut.");
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || "Došlo je do greške.");
    }

    return data;
};
