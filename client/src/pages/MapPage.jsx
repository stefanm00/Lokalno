import { Link, useSearchParams } from "react-router";
import ProductFilters from "../components/ProductFilters.jsx";
import ProductsMap from "../components/ProductsMap.jsx";
import useFetch from "../hooks/useFetch.js";

const MapPage = () => {
    const [searchParams] = useSearchParams();
    const { data, error, loading } = useFetch(`/api/products?${searchParams}`);

    return (
        <>
            <div className="page-head">
                <h1>Mapa</h1>
                <Link to={`/prodavnica?${searchParams}`} className="button secondary">Prikaži kao listu</Link>
            </div>
            <ProductFilters />

            {loading && <p>Učitavanje...</p>}
            {error && <p className="error">{error}</p>}
            {data && data.products.length === 0 && <p>Nema oglasa za zadate uslove.</p>}
            {data && <ProductsMap products={data.products} />}
        </>
    );
};

export default MapPage;
