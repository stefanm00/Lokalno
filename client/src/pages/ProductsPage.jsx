import { Link, useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard.jsx";
import ProductFilters from "../components/ProductFilters.jsx";
import useFetch from "../hooks/useFetch.js";

const ProductsPage = () => {
    const [searchParams] = useSearchParams();
    const { data, error, loading } = useFetch(`/api/products?${searchParams}`);

    return (
        <>
            <h1>Oglasi</h1>
            <p><Link to={`/mapa?${searchParams}`}>Prikaži na mapi</Link></p>
            <ProductFilters />

            {loading && <p>Učitavanje...</p>}
            {error && <p className="error">{error}</p>}
            {data && data.products.length === 0 && <p>Nema oglasa za zadate uslove.</p>}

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
