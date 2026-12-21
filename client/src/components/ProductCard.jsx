import { Link } from "react-router";
import { API_URL } from "../api.js";
import { CATEGORIES, formatPrice } from "../constants.js";

const ProductCard = ({ product }) => {
    return (
        <Link to={`/oglasi/${product._id}`} className="card">
            <img src={`${API_URL}${product.image}`} alt={product.name} />
            <div className="card-body">
                <p className="card-category">{CATEGORIES[product.category]}</p>
                <h3>{product.name}</h3>
                <p className="price">{formatPrice(product)}</p>
                <p className="muted">{product.city}{product.offersDelivery && " · Dostava"}</p>
            </div>
        </Link>
    );
};

export default ProductCard;
