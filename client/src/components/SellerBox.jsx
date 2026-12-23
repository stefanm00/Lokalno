import { Link, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import SellerContact from "./SellerContact.jsx";
import SellerRating from "./SellerRating.jsx";

const SellerBox = ({ seller }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const isMe = user?.id === seller._id;

    return (
        <section className="seller">
            <h3>Prodavac: <Link to={`/prodavci/${seller._id}`}>{seller.name}</Link></h3>
            <SellerRating sellerId={seller._id} canRate={Boolean(user) && !isMe} />

            {user && !isMe && <SellerContact sellerId={seller._id} />}
            {isMe && <p className="muted">Ovo je vaš oglas.</p>}
            {!loading && !user && (
                <p>
                    <Link to="/prijava" state={{ from: location.pathname }}>Prijavite se</Link>
                    {" "}da vidite kontakt, ocenite prodavca i sačuvate oglas.
                </p>
            )}
        </section>
    );
};

export default SellerBox;
