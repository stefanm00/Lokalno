import { useState } from "react";
import { apiRequest } from "../api.js";
import useFetch from "../hooks/useFetch.js";

const SaveButton = ({ productId }) => {
    const { data } = useFetch("/api/saved");
    const [changed, setChanged] = useState(null);
    const [error, setError] = useState("");

    if (!data) return null;

    const saved = changed ?? data.products.some((product) => product._id === productId);

    const toggle = async () => {
        setError("");

        try {
            await apiRequest(`/api/saved/${productId}`, { method: saved ? "DELETE" : "PUT" });
            setChanged(!saved);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <>
            <button type="button" className={saved ? "secondary" : ""} onClick={toggle}>
                {saved ? "Ukloni iz sačuvanih" : "Sačuvaj oglas"}
            </button>
            {error && <p className="error">{error}</p>}
        </>
    );
};

export default SaveButton;
