import { createContext, useContext, useState } from "react";
import { MAX_QUANTITY, quantityStep } from "../constants.js";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext(null);

const load = (key) => {
    try {
        const items = JSON.parse(localStorage.getItem(key));
        return Array.isArray(items) ? items : [];
    } catch {
        return [];
    }
};

const round = (number) => Math.round(number * 100) / 100;

// Korpa se čuva u pregledaču, posebna za svakog korisnika
export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const key = user ? `cart-${user.id}` : null;

    const [items, setItems] = useState([]);
    const [loadedKey, setLoadedKey] = useState(null);

    // Pri prijavi ili odjavi učitava se korpa tog korisnika
    if (key !== loadedKey) {
        setLoadedKey(key);
        setItems(key ? load(key) : []);
    }

    const update = (next) => {
        setItems(next);
        if (key) localStorage.setItem(key, JSON.stringify(next));
    };

    // Za prikaz se pamti samo ono što korpa koristi; cene i uslove na kraju proverava server
    const addItem = (product) => {
        const step = quantityStep(product.unit);
        const existing = items.find((item) => item.product._id === product._id);

        if (existing) {
            const quantity = Math.min(round(existing.quantity + step), MAX_QUANTITY);
            update(items.map((item) => (item === existing ? { ...item, quantity } : item)));
            return;
        }

        const { _id, name, price, unit, image, offersDelivery, offersOnlinePayment, seller } = product;
        const snapshot = { _id, name, price, unit, image, offersDelivery, offersOnlinePayment, seller: { _id: seller._id, name: seller.name } };

        update([...items, { product: snapshot, quantity: step }]);
    };

    const setQuantity = (productId, quantity) =>
        update(items.map((item) => (item.product._id === productId ? { ...item, quantity } : item)));

    const removeItem = (productId) => update(items.filter((item) => item.product._id !== productId));

    const clear = () => update([]);

    return (
        <CartContext.Provider value={{ items, addItem, setQuantity, removeItem, clear }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
