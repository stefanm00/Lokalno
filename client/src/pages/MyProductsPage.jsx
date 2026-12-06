import { useState } from "react";
import { Link } from "react-router";
import { apiRequest } from "../api.js";
import ProductCard from "../components/ProductCard.jsx";
import useFetch from "../hooks/useFetch.js";

const MyProductsPage = () => {
    const { data, error, loading } = useFetch("/api/products/mine");
    const [deletedIds, setDeletedIds] = useState([]);
    const [deleteError, setDeleteError] = useState("");

    const products = data?.products.filter((product) => !deletedIds.includes(product._id));

    const handleDelete = async (product) => {
        if (!window.confirm(`Obrisati oglas "${product.name}"?`)) return;

        setDeleteError("");

        try {
            await apiRequest(`/api/products/${product._id}`, { method: "DELETE" });
            setDeletedIds((ids) => [...ids, product._id]);
        } catch (err) {
            setDeleteError(err.message);
        }
    };

    return (
        <>
            <h1>Moji oglasi</h1>
            <p><Link to="/oglasi/novi">+ Dodaj oglas</Link></p>

            {loading && <p>Učitavanje...</p>}
            {error && <p className="error">{error}</p>}
            {deleteError && <p className="error">{deleteError}</p>}
            {products && products.length === 0 && <p>Još nemate oglase.</p>}

            {products && (
                <div className="grid">
                    {products.map((product) => (
                        <div key={product._id}>
                            <ProductCard product={product} />
                            <div className="actions">
                                <Link to={`/oglasi/${product._id}/izmena`}>Izmeni</Link>
                                <button type="button" className="secondary" onClick={() => handleDelete(product)}>
                                    Obriši
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default MyProductsPage;
