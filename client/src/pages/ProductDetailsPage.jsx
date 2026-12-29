import { Link, useParams } from "react-router";
import { API_URL } from "../api.js";
import AddToCartButton from "../components/AddToCartButton.jsx";
import BaseMap, { MapMarker } from "../components/BaseMap.jsx";
import SaveButton from "../components/SaveButton.jsx";
import SellerBox from "../components/SellerBox.jsx";
import { CATEGORIES, formatPrice } from "../constants.js";
import { useAuth } from "../context/AuthContext.jsx";
import useFetch from "../hooks/useFetch.js";

const ProductDetailsPage = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const { data, error, loading } = useFetch(`/api/products/${id}`);

    if (loading) return <p>Učitavanje...</p>;
    if (error) return <p className="error">{error}</p>;

    const { product } = data;
    const position = [product.location.lat, product.location.lng];

    return (
        <>
            <p><Link to="/prodavnica">&larr; Svi oglasi</Link></p>
            <div className="details">
                <img src={`${API_URL}${product.image}`} alt={product.name} />
                <div>
                    <h1>{product.name}</h1>
                    <p className="price">{formatPrice(product)}</p>
                    <p className="muted">{CATEGORIES[product.category]} · {product.city}</p>
                    {product.description && <p>{product.description}</p>}
                    <p>Dostava: {product.offersDelivery ? "da" : "ne"}</p>
                    <p>Online plaćanje: {product.offersOnlinePayment ? "da" : "ne"}</p>

                    {user && product.seller && user.id !== product.seller._id && (
                        <div className="row buy">
                            <AddToCartButton key={`cart-${product._id}`} product={product} />
                            <SaveButton key={product._id} productId={product._id} />
                        </div>
                    )}
                    {product.seller && <SellerBox key={product.seller._id} seller={product.seller} />}
                </div>
            </div>

            <h2>Lokacija</h2>
            <BaseMap key={product._id} center={position} zoom={13}>
                <MapMarker position={position} />
            </BaseMap>
        </>
    );
};

export default ProductDetailsPage;
