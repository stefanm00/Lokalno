import { useState } from "react";
import { Link } from "react-router";
import { apiRequest } from "../api.js";
import { CATEGORIES, formatPrice } from "../constants.js";
import useFetch from "../hooks/useFetch.js";
import { matchesSearch } from "../utils/search.js";

const AdminProducts = () => {
    const { data, error, loading } = useFetch("/api/admin/products");
    const [deletedIds, setDeletedIds] = useState([]);
    const [search, setSearch] = useState("");
    const [actionError, setActionError] = useState("");

    if (loading) return <p>Učitavanje...</p>;
    if (error) return <p className="error">{error}</p>;

    const products = data.products.filter(
        (product) =>
            !deletedIds.includes(product._id) &&
            matchesSearch(search, product.name, product.city, product.seller?.name)
    );

    // Brisanje ide preko iste rute kao za vlasnika; server dozvoljava i adminu
    const handleDelete = async (product) => {
        if (!window.confirm(`Obrisati oglas "${product.name}"?`)) return;

        setActionError("");

        try {
            await apiRequest(`/api/products/${product._id}`, { method: "DELETE" });
            setDeletedIds((ids) => [...ids, product._id]);
        } catch (err) {
            setActionError(err.message);
        }
    };

    return (
        <>
            <input
                type="search"
                placeholder="Pretraga po nazivu, mestu ili prodavcu"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            {actionError && <p className="error">{actionError}</p>}

            <div className="table-wrap">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Naziv</th>
                            <th>Kategorija</th>
                            <th>Cena</th>
                            <th>Mesto</th>
                            <th>Prodavac</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => {
                            const sellerBlocked = product.seller?.isBlocked;

                            return (
                                <tr key={product._id} className={sellerBlocked ? "blocked" : ""}>
                                    <td>
                                        {/* Oglas blokiranog prodavca nema javnu stranicu */}
                                        {sellerBlocked ? product.name : <Link to={`/oglasi/${product._id}`}>{product.name}</Link>}
                                    </td>
                                    <td>{CATEGORIES[product.category]}</td>
                                    <td>{formatPrice(product)}</td>
                                    <td>{product.city}</td>
                                    <td>
                                        {product.seller ? `${product.seller.name} (${product.seller.email})` : "obrisan nalog"}
                                        {sellerBlocked && " - blokiran"}
                                    </td>
                                    <td>
                                        <button type="button" className="secondary" onClick={() => handleDelete(product)}>
                                            Obriši
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            {products.length === 0 && <p>Nema oglasa za zadatu pretragu.</p>}
        </>
    );
};

export default AdminProducts;
