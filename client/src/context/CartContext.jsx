import { createContext, useContext, useState } from "react";
import { MAX_QUANTITY, formatMoney, quantityStep } from "../constants.js";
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

// Samo ono što treba za prikaz, cene ionako proverava server
const toCartProduct = (product) => ({
    _id: product._id,
    name: product.name,
    price: product.price,
    unit: product.unit,
    image: product.image,
    offersDelivery: product.offersDelivery,
    offersOnlinePayment: product.offersOnlinePayment,
    seller: { _id: product.seller._id, name: product.seller.name }
});

// Korpa u localStorage, posebno za svakog korisnika
export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const key = user ? `cart-${user.id}` : null;

    const [items, setItems] = useState([]);
    const [loadedKey, setLoadedKey] = useState(null);

    // Prijava/odjava -> učitava se korpa tog korisnika
    if (key !== loadedKey) {
        setLoadedKey(key);
        setItems(key ? load(key) : []);
    }

    const update = (next) => {
        setItems(next);
        if (key) localStorage.setItem(key, JSON.stringify(next));
    };

    const addItem = (product) => {
        const step = quantityStep(product.unit);
        const existing = items.find((item) => item.product._id === product._id);

        if (existing) {
            const quantity = Math.min(round(existing.quantity + step), MAX_QUANTITY);
            update(items.map((item) => (item === existing ? { ...item, quantity } : item)));
            return;
        }

        update([...items, { product: toCartProduct(product), quantity: step }]);
    };

    // Sveži podaci sa servera -> vraća poruke o promenama
    const refresh = (products) => {
        const next = [];
        const messages = [];

        for (const item of items) {
            const fresh = products.find((product) => product._id === item.product._id);

            // Obrisan oglas ili blokiran prodavac
            if (!fresh || !fresh.seller) {
                messages.push(`"${item.product.name}" više nije dostupan i uklonjen je iz korpe.`);
                continue;
            }

            if (fresh.price !== item.product.price) {
                messages.push(
                    `Cena za "${fresh.name}" je promenjena: ${formatMoney(item.product.price)} -> ${formatMoney(fresh.price)}.`
                );
            }

            // Ako je promenjena jedinica, količina se vraća na najmanju
            const step = quantityStep(fresh.unit);
            const quantity = Number.isInteger(item.quantity / step) ? item.quantity : step;

            next.push({ product: toCartProduct(fresh), quantity });
        }

        update(next);
        return messages;
    };

    const setQuantity = (productId, quantity) =>
        update(items.map((item) => (item.product._id === productId ? { ...item, quantity } : item)));

    const removeItem = (productId) => update(items.filter((item) => item.product._id !== productId));

    const clear = () => update([]);

    return (
        <CartContext.Provider value={{ items, addItem, setQuantity, removeItem, clear, refresh }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
