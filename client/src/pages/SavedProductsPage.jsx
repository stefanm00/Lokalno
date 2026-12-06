import { useState } from "react";
import { apiRequest } from "../api.js";
import ProductCard from "../components/ProductCard.jsx";
import useFetch from "../hooks/useFetch.js";

const SavedProductsPage = () => {
    const { data, error, loading } = useFetch("/api/saved");
    const [removedIds, setRemovedIds] = useState([]);
    const [removeError, setRemoveError] = useState("");

    const products = data?.products.filter((product) => !removedIds.includes(product._id));

    const handleRemove = async (id) => {
        setRemoveError("");

        try {
            await apiRequest(`/api/saved/${id}`, { method: "DELETE" });
            setRemovedIds((ids) => [...ids, id]);
        } catch (err) {
            setRemoveError(err.message);
        }
    };

    return (
        <>
            <h1>Sačuvani oglasi</h1>

            {loading && <p>Učitavanje...</p>}
            {error && <p className="error">{error}</p>}
            {removeError && <p className="error">{removeError}</p>}
            {products && products.length === 0 && <p>Nemate sačuvane oglase.</p>}

            {products && (
                <div className="grid">
                    {products.map((product) => (
                        <div key={product._id}>
                            <ProductCard product={product} />
                            <div className="actions">
                                <button type="button" className="secondary" onClick={() => handleRemove(product._id)}>
                                    Ukloni
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default SavedProductsPage;
