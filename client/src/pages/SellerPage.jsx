import { Link, useLocation, useParams } from "react-router";
import ProductCard from "../components/ProductCard.jsx";
import ProductsMap from "../components/ProductsMap.jsx";
import SellerContact from "../components/SellerContact.jsx";
import SellerRating from "../components/SellerRating.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import useFetch from "../hooks/useFetch.js";

// Javna stranica prodavca sa svim njegovim oglasima
const SellerPage = () => {
    const { id } = useParams();
    const { user, loading: authLoading } = useAuth();
    const location = useLocation();
    const sellerData = useFetch(`/api/sellers/${id}`);
    const productsData = useFetch(`/api/products?seller=${id}`);

    if (sellerData.loading) return <p>Učitavanje...</p>;
    if (sellerData.error) return <p className="error">{sellerData.error}</p>;

    const { seller } = sellerData.data;
    const products = productsData.data?.products || [];
    const isMe = user?.id === seller.id;

    return (
        <>
            <p><Link to="/prodavnica">&larr; Svi oglasi</Link></p>
            <h1>{seller.name}</h1>
            {seller.city && <p className="muted">{seller.city}</p>}

            <SellerRating sellerId={seller.id} canRate={Boolean(user) && !isMe} />
            {user && !isMe && <SellerContact sellerId={seller.id} />}
            {isMe && <p className="muted">Ovako vašu stranicu vide drugi.</p>}
            {!authLoading && !user && (
                <p>
                    <Link to="/prijava" state={{ from: location.pathname }}>Prijavite se</Link>
                    {" "}da vidite kontakt i ocenite prodavca.
                </p>
            )}

            <h2>Oglasi</h2>
            {productsData.loading && <p>Učitavanje...</p>}
            {productsData.error && <p className="error">{productsData.error}</p>}
            {productsData.data && products.length === 0 && <p>Prodavac trenutno nema oglasa.</p>}

            <div className="grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>

            {products.length > 0 && (
                <>
                    <h2>Lokacija</h2>
                    <ProductsMap products={products} />
                </>
            )}
        </>
    );
};

export default SellerPage;
