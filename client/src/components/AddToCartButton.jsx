import { Link } from "react-router";
import { formatQuantity } from "../constants.js";
import { useCart } from "../context/CartContext.jsx";

const AddToCartButton = ({ product }) => {
    const { items, addItem } = useCart();
    const inCart = items.find((item) => item.product._id === product._id);

    return (
        <div className="row">
            <button type="button" onClick={() => addItem(product)}>
                {inCart ? "Dodaj još" : "Dodaj u korpu"}
            </button>
            {inCart && <Link to="/korpa">U korpi: {formatQuantity(inCart.quantity, product.unit)}</Link>}
        </div>
    );
};

export default AddToCartButton;
