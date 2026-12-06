import { useState } from "react";
import { apiRequest } from "../api.js";
import useFetch from "../hooks/useFetch.js";

const SellerRating = ({ sellerId, canRate }) => {
    const stats = useFetch(`/api/sellers/${sellerId}`);
    const mine = useFetch(canRate ? `/api/sellers/${sellerId}/rating/mine` : null);
    const [updated, setUpdated] = useState(null);
    const [error, setError] = useState("");

    // Posle ocenjivanja važe novi brojevi koje vrati server
    const counts = updated || stats.data;
    const myRating = updated ? updated.myRating : mine.data?.myRating;

    if (!counts) return stats.error ? <p className="error">{stats.error}</p> : null;

    // Klik na već izabranu ocenu je uklanja
    const rate = async (value) => {
        setError("");

        try {
            setUpdated(await apiRequest(`/api/sellers/${sellerId}/rating`, {
                method: "PUT",
                body: JSON.stringify({ value: myRating === value ? 0 : value })
            }));
        } catch (err) {
            setError(err.message);
        }
    };

    const button = (value, text) => (
        <button
            type="button"
            className={myRating === value ? "" : "secondary"}
            aria-pressed={myRating === value}
            onClick={() => rate(value)}
        >
            {text}
        </button>
    );

    return (
        <>
            {canRate ? (
                <div className="row">
                    {button(1, `👍 ${counts.likes}`)}
                    {button(-1, `👎 ${counts.dislikes}`)}
                </div>
            ) : (
                <p>👍 {counts.likes} &nbsp; 👎 {counts.dislikes}</p>
            )}
            {error && <p className="error">{error}</p>}
        </>
    );
};

export default SellerRating;
