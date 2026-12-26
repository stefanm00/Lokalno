import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const MAX_ITEMS = 50;
const MAX_QUANTITY = 1000;

const fail = (res, status, message) => {
    res.status(status).json({ message });
};

// items: [{ productId, quantity }], isti proizvod se sabira
const parseItems = (items) => {
    if (!Array.isArray(items) || items.length === 0 || items.length > MAX_ITEMS) return null;

    const quantities = new Map();

    for (const item of items) {
        const id = item?.productId;
        const quantity = item?.quantity;

        if (typeof id !== "string" || !mongoose.isValidObjectId(id)) return null;
        if (typeof quantity !== "number" || quantity <= 0) return null;

        quantities.set(id, (quantities.get(id) || 0) + quantity);
    }

    for (const quantity of quantities.values()) {
        if (quantity > MAX_QUANTITY) return null;
    }

    return quantities;
};

const roundMoney = (value) => Math.round(value * 100) / 100;

// kg i l po pola, ostalo cele količine (kao na klijentu)
const isValidQuantity = (quantity, unit) => {
    const step = unit === "kg" || unit === "l" ? 0.5 : 1;
    return Number.isInteger(quantity / step);
};

// Iz korpe se pravi po jedna narudžbina za svakog prodavca
export const createOrders = async (req, res) => {
    const { deliveryMethod = "pickup", paymentMethod = "cash", address, phone, note } = req.body || {};

    const quantities = parseItems(req.body?.items);

    if (!quantities) {
        fail(res, 400, "Korpa nije ispravna.");
        return;
    }

    if (!["pickup", "delivery"].includes(deliveryMethod) || !["cash", "online"].includes(paymentMethod)) {
        fail(res, 400, "Način preuzimanja ili plaćanja nije ispravan.");
        return;
    }

    // Cene i nazivi se uzimaju iz baze, ne od klijenta
    const products = await Product.find({ _id: { $in: [...quantities.keys()] } }).populate("seller", "isBlocked");

    if (products.length !== quantities.size) {
        fail(res, 400, "Neki proizvodi iz korpe više ne postoje. Osvežite stranicu.");
        return;
    }

    // Grupisanje po prodavcu
    const groups = new Map();

    for (const product of products) {
        if (!product.seller || product.seller.isBlocked) {
            fail(res, 400, `Proizvod "${product.name}" trenutno nije dostupan.`);
            return;
        }

        if (product.seller._id.equals(req.user._id)) {
            fail(res, 400, "Ne možete naručiti sopstveni proizvod.");
            return;
        }

        if (deliveryMethod === "delivery" && !product.offersDelivery) {
            fail(res, 400, `Proizvod "${product.name}" nema dostavu.`);
            return;
        }

        if (paymentMethod === "online" && !product.offersOnlinePayment) {
            fail(res, 400, `Proizvod "${product.name}" nema online plaćanje.`);
            return;
        }

        const quantity = quantities.get(product._id.toString());

        if (!isValidQuantity(quantity, product.unit)) {
            fail(res, 400, `Količina za proizvod "${product.name}" nije ispravna.`);
            return;
        }

        const sellerId = product.seller._id.toString();
        if (!groups.has(sellerId)) groups.set(sellerId, []);

        groups.get(sellerId).push({
            product: product._id,
            name: product.name,
            price: product.price,
            unit: product.unit,
            quantity
        });
    }

    const orders = [];

    // Prvo se proveravaju sve, pa tek onda čuvaju
    for (const [sellerId, items] of groups) {
        orders.push(new Order({
            buyer: req.user._id,
            seller: sellerId,
            items,
            total: roundMoney(items.reduce((sum, item) => sum + item.price * item.quantity, 0)),
            deliveryMethod,
            address,
            phone,
            note,
            paymentMethod,
            // Simulacija: online je odmah plaćeno
            paymentStatus: paymentMethod === "online" ? "paid" : "unpaid"
        }));
    }

    await Promise.all(orders.map((order) => order.validate()));
    await Promise.all(orders.map((order) => order.save()));

    res.status(201).json({ message: "Narudžbina je poslata.", orders });
};

// Moje narudžbine (kupac), sa kontaktom prodavca
export const getMyOrders = async (req, res) => {
    const orders = await Order.find({ buyer: req.user._id })
        .populate("seller", "name city phone email")
        .populate("items.product", "_id") // obrisan oglas -> null
        .sort({ createdAt: -1 });

    res.json({ orders });
};

// Primljene narudžbine (prodavac)
export const getReceivedOrders = async (req, res) => {
    const orders = await Order.find({ seller: req.user._id })
        .populate("buyer", "name")
        .populate("items.product", "_id")
        .sort({ createdAt: -1 });

    res.json({ orders });
};

// Broj primljenih narudžbina na čekanju (za meni)
export const getPendingCount = async (req, res) => {
    const count = await Order.countDocuments({ seller: req.user._id, status: "pending" });
    res.json({ count });
};

// Narudžbinu vide samo kupac i prodavac
const findOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order || (!order.buyer.equals(req.user._id) && !order.seller.equals(req.user._id))) {
        fail(res, 404, "Narudžbina nije pronađena.");
        return null;
    }

    return order;
};

// Odbijanje i otkazivanje, plaćeno se vraća
const closeOrder = async (order, status) => {
    order.status = status;
    if (order.paymentStatus === "paid") order.paymentStatus = "refunded";

    await order.save();
};

export const acceptOrder = async (req, res) => {
    const order = await findOrder(req, res);
    if (!order) return;

    if (!order.seller.equals(req.user._id)) {
        fail(res, 403, "Samo prodavac može da prihvati narudžbinu.");
        return;
    }

    if (order.status !== "pending") {
        fail(res, 400, "Narudžbina više nije na čekanju.");
        return;
    }

    order.status = "accepted";
    await order.save();

    res.json({ message: "Narudžbina je prihvaćena.", order });
};

export const rejectOrder = async (req, res) => {
    const order = await findOrder(req, res);
    if (!order) return;

    if (!order.seller.equals(req.user._id)) {
        fail(res, 403, "Samo prodavac može da odbije narudžbinu.");
        return;
    }

    if (order.status !== "pending") {
        fail(res, 400, "Narudžbina više nije na čekanju.");
        return;
    }

    await closeOrder(order, "rejected");

    res.json({ message: "Narudžbina je odbijena.", order });
};

// Kupac otkazuje narudžbinu na čekanju, prodavac prihvaćenu
export const cancelOrder = async (req, res) => {
    const order = await findOrder(req, res);
    if (!order) return;

    const isBuyer = order.buyer.equals(req.user._id);

    if (isBuyer && order.status !== "pending") {
        fail(res, 400, "Otkazati se može samo narudžbina na čekanju.");
        return;
    }

    if (!isBuyer && order.status !== "accepted") {
        fail(res, 400, "Prodavac može da otkaže samo prihvaćenu narudžbinu.");
        return;
    }

    await closeOrder(order, "cancelled");

    res.json({ message: "Narudžbina je otkazana.", order });
};

// Prodavac završava narudžbinu kad je isporučena ili preuzeta
export const completeOrder = async (req, res) => {
    const order = await findOrder(req, res);
    if (!order) return;

    if (!order.seller.equals(req.user._id)) {
        fail(res, 403, "Samo prodavac može da završi narudžbinu.");
        return;
    }

    if (order.status !== "accepted") {
        fail(res, 400, "Završiti se može samo prihvaćena narudžbina.");
        return;
    }

    order.status = "completed";
    // Gotovina se plaća pri preuzimanju
    if (order.paymentStatus === "unpaid") order.paymentStatus = "paid";
    await order.save();

    res.json({ message: "Narudžbina je završena.", order });
};
