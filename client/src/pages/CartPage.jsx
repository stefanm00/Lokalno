import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiRequest, API_URL } from "../api.js";
import SubmitForm from "../components/SubmitForm.jsx";
import { MAX_QUANTITY, formatMoney, quantityStep } from "../constants.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const CartPage = () => {
    const { user } = useAuth();
    const { items, setQuantity, removeItem, clear, refresh } = useCart();
    const navigate = useNavigate();

    const [delivery, setDelivery] = useState("pickup");
    const [payment, setPayment] = useState("cash");

    const [checking, setChecking] = useState(items.length > 0);
    const [messages, setMessages] = useState([]);
    const [refreshError, setRefreshError] = useState("");

    // Pri otvaranju korpe -> sveže cene i dostupnost sa servera
    useEffect(() => {
        if (items.length === 0) return;

        const ids = items.map((item) => item.product._id).join(",");
        const controller = new AbortController();

        apiRequest(`/api/products?ids=${ids}`, { signal: controller.signal })
            .then((data) => {
                if (controller.signal.aborted) return;
                setMessages(refresh(data.products));
                setChecking(false);
            })
            .catch((err) => {
                if (controller.signal.aborted) return;
                setRefreshError(`Cene nisu osvežene. ${err.message}`);
                setChecking(false);
            });

        return () => controller.abort();
        // Samo jednom, pri otvaranju stranice
    }, []);

    if (checking) {
        return (
            <>
                <h1>Korpa</h1>
                <p>Učitavanje...</p>
            </>
        );
    }

    const notices = (
        <>
            {refreshError && <p className="error">{refreshError}</p>}
            {messages.length > 0 && (
                <div className="notice">
                    {messages.map((message, index) => <p key={index}>{message}</p>)}
                </div>
            )}
        </>
    );

    if (items.length === 0) {
        return (
            <>
                <h1>Korpa</h1>
                {notices}
                <p>Korpa je prazna. <Link to="/prodavnica">Pogledajte oglase</Link></p>
            </>
        );
    }

    // Dostava i online plaćanje samo ako ih nude svi proizvodi
    const canDeliver = items.every((item) => item.product.offersDelivery);
    const canPayOnline = items.every((item) => item.product.offersOnlinePayment);
    const deliveryMethod = canDeliver ? delivery : "pickup";
    const paymentMethod = deliveryMethod === "delivery" && canPayOnline ? payment : "cash";

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const sellerCount = new Set(items.map((item) => item.product.seller._id)).size;

    // Samo ispravna količina (vidi quantityStep)
    const handleQuantity = (item, value) => {
        const quantity = Number(value);
        const step = quantityStep(item.product.unit);

        if (quantity > 0 && quantity <= MAX_QUANTITY && Number.isInteger(quantity / step)) {
            setQuantity(item.product._id, quantity);
        }
    };

    const handleSubmit = async (values) => {
        await apiRequest("/api/orders", {
            method: "POST",
            body: JSON.stringify({
                items: items.map((item) => ({ productId: item.product._id, quantity: item.quantity })),
                deliveryMethod,
                paymentMethod,
                phone: values.phone,
                address: deliveryMethod === "delivery" ? values.address : undefined,
                note: values.note || undefined
            })
        });

        clear();
        navigate("/narudzbine");
    };

    return (
        <>
            <h1>Korpa</h1>
            {notices}

            {items.map((item) => {
                const { product } = item;
                const step = quantityStep(product.unit);

                return (
                    <div className="cart-item" key={product._id}>
                        <img src={`${API_URL}${product.image}`} alt={product.name} />
                        <div>
                            <Link to={`/oglasi/${product._id}`}>{product.name}</Link>
                            <p className="muted">Prodavac: {product.seller.name}</p>
                            <p>{formatMoney(product.price)} / {product.unit}</p>
                        </div>
                        <label>
                            Količina ({product.unit})
                            <input
                                type="number"
                                min={step}
                                max={MAX_QUANTITY}
                                step={step}
                                defaultValue={item.quantity}
                                onChange={(e) => handleQuantity(item, e.target.value)}
                                // Neispravan unos se vraća na staru količinu
                                onBlur={(e) => { e.target.value = item.quantity; }}
                            />
                        </label>
                        <p className="price">{formatMoney(product.price * item.quantity)}</p>
                        <button type="button" className="secondary" onClick={() => removeItem(product._id)}>
                            Ukloni
                        </button>
                    </div>
                );
            })}

            <p className="price">Ukupno: {formatMoney(total)}</p>
            {sellerCount > 1 && (
                <p className="hint muted">Proizvodi od {sellerCount} prodavaca biće poslati kao zasebne narudžbine.</p>
            )}

            <h2>Podaci za narudžbinu</h2>
            <SubmitForm onSubmit={handleSubmit} buttonText="Pošalji narudžbinu">
                <label>
                    Preuzimanje
                    <select value={deliveryMethod} onChange={(e) => setDelivery(e.target.value)}>
                        <option value="pickup">Lično preuzimanje</option>
                        <option value="delivery" disabled={!canDeliver}>
                            Dostava{canDeliver ? "" : " (nije dostupna za sve proizvode)"}
                        </option>
                    </select>
                </label>
                {deliveryMethod === "delivery" && (
                    <label>
                        Adresa za dostavu
                        <input name="address" maxLength={200} required />
                    </label>
                )}
                <label>
                    Plaćanje
                    <select value={paymentMethod} onChange={(e) => setPayment(e.target.value)}>
                        <option value="cash">Gotovinom pri preuzimanju</option>
                        <option value="online" disabled={deliveryMethod !== "delivery" || !canPayOnline}>
                            Online (samo uz dostavu i ako ga nude svi proizvodi)
                        </option>
                    </select>
                </label>
                <label>
                    Telefon
                    <input name="phone" type="tel" maxLength={30} defaultValue={user.phone} required />
                </label>
                <label>
                    Napomena (nije obavezno)
                    <textarea name="note" rows={3} maxLength={500} />
                </label>
            </SubmitForm>
        </>
    );
};

export default CartPage;
