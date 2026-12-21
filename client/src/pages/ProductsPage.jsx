import { Link, useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard.jsx";
import ProductFilters from "../components/ProductFilters.jsx";
import useFetch from "../hooks/useFetch.js";

const ProductsPage = () => {
    const [searchParams] = useSearchParams();
    const { data, error, loading } = useFetch(`/api/products?${searchParams}`);

    return (
        <>
            <div className="page-head">
                <h1>Prodavnica</h1>
                <Link to={`/mapa?${searchParams}`} className="button secondary">Prikaži na mapi</Link>
            </div>
            <ProductFilters />

            {loading && <p>Učitavanje...</p>}
            {error && <p className="error">{error}</p>}
            {data && data.products.length === 0 && <p>Nema oglasa za zadate uslove.</p>}

            {data && data.products.length > 0 && <p className="muted">Broj oglasa: {data.products.length}</p>}

            {data && (
                <div className="grid">
                    {data.products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            )}
        </>
    );
};

export default ProductsPage;
