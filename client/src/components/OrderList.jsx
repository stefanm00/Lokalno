import { useState } from "react";
import { apiRequest } from "../api.js";
import {
    DELIVERY_LABELS,
    PAYMENT_LABELS,
    PAYMENT_STATUS_LABELS,
    STATUS_LABELS,
    formatMoney,
    formatQuantity
} from "../constants.js";
import useFetch from "../hooks/useFetch.js";

// Dugmad koja kupac i prodavac vide, u zavisnosti od statusa narudžbine
const BUYER_ACTIONS = [
    { action: "cancel", text: "Otkaži", status: "pending", confirm: "Otkazati narudžbinu?" }
];

const SELLER_ACTIONS = [
    { action: "accept", text: "Prihvati", status: "pending" },
    { action: "reject", text: "Odbij", status: "pending", confirm: "Odbiti narudžbinu?" },
    { action: "complete", text: "Označi kao završenu", status: "accepted" }
];

// Lista narudžbina: role "buyer" (moje) ili "seller" (primljene)
const OrderList = ({ role }) => {
    const path = role === "buyer" ? "/api/orders/mine" : "/api/orders/received";
    const { data, error, loading } = useFetch(path);
    const [changes, setChanges] = useState({});
    const [actionError, setActionError] = useState("");

    if (loading) return <p>Učitavanje...</p>;
    if (error) return <p className="error">{error}</p>;
    if (data.orders.length === 0) return <p>Nema narudžbina.</p>;

    const actions = role === "buyer" ? BUYER_ACTIONS : SELLER_ACTIONS;

    const handleAction = async (order, { action, confirm }) => {
        if (confirm && !window.confirm(confirm)) return;

        setActionError("");

        try {
            const result = await apiRequest(`/api/orders/${order._id}/${action}`, { method: "PUT" });
            setChanges((current) => ({
                ...current,
                [order._id]: { status: result.order.status, paymentStatus: result.order.paymentStatus }
            }));
        } catch (err) {
            setActionError(err.message);
        }
    };

    return (
        <>
            {actionError && <p className="error">{actionError}</p>}

            {data.orders.map((saved) => {
                // Odgovor na akciju ne sadrži podatke o drugoj strani, pa se menjaju samo statusi
                const order = { ...saved, ...changes[saved._id] };
                const other = role === "buyer" ? order.seller : order.buyer;

                return (
                    <div className="order" key={order._id}>
                        <div className="order-head">
                            <strong>
                                {role === "buyer" ? "Prodavac" : "Kupac"}: {other?.name || "obrisan nalog"}
                            </strong>
                            <span className={`status status-${order.status}`}>{STATUS_LABELS[order.status]}</span>
                        </div>
                        <p className="muted">{new Date(order.createdAt).toLocaleString("sr-Latn-RS")}</p>

                        <ul>
                            {order.items.map((item) => (
                                <li key={item.product || item.name}>
                                    {item.name} × {formatQuantity(item.quantity, item.unit)} ({formatMoney(item.price)} / {item.unit})
                                </li>
                            ))}
                        </ul>

                        <p className="price">Ukupno: {formatMoney(order.total)}</p>
                        <p>{DELIVERY_LABELS[order.deliveryMethod]}{order.address && `: ${order.address}`}</p>
                        <p>
                            Plaćanje: {PAYMENT_LABELS[order.paymentMethod]} ({PAYMENT_STATUS_LABELS[order.paymentStatus]})
                        </p>
                        {role === "seller" && <p>Telefon kupca: <a href={`tel:${order.phone}`}>{order.phone}</a></p>}
                        {order.note && <p>Napomena: {order.note}</p>}

                        <div className="row">
                            {actions
                                .filter((item) => item.status === order.status)
                                .map((item) => (
                                    <button
                                        key={item.action}
                                        type="button"
                                        className={item.confirm ? "secondary" : ""}
                                        onClick={() => handleAction(order, item)}
                                    >
                                        {item.text}
                                    </button>
                                ))}
                        </div>
                    </div>
                );
            })}
        </>
    );
};

export default OrderList;
