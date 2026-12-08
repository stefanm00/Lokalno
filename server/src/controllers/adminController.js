import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

// Svi korisnici sa brojem oglasa
export const getUsers = async (req, res) => {
    const [users, counts] = await Promise.all([
        User.find().select("name email phone city role isBlocked createdAt").sort({ createdAt: -1 }),
        Product.aggregate([{ $group: { _id: "$seller", count: { $sum: 1 } } }])
    ]);

    const productCount = new Map(counts.map((item) => [item._id.toString(), item.count]));

    res.json({
        users: users.map((user) => ({
            ...user.toObject(),
            productCount: productCount.get(user._id.toString()) || 0
        }))
    });
};

// body: { blocked: true | false }
export const setBlocked = async (req, res) => {
    const blocked = req.body?.blocked;

    if (typeof blocked !== "boolean") {
        res.status(400).json({ message: "Neispravan zahtev." });
        return;
    }

    const user = await User.findById(req.params.id);

    if (!user) {
        res.status(404).json({ message: "Korisnik nije pronađen." });
        return;
    }

    // Time je pokriveno i da admin ne može da blokira sam sebe
    if (user.role === "admin") {
        res.status(400).json({ message: "Administrator ne može biti blokiran." });
        return;
    }

    await User.updateOne({ _id: user._id }, { isBlocked: blocked });

    // Narudžbine blokiranog korisnika koje čekaju se otkazuju, a plaćene vraćaju
    if (blocked) {
        const pending = { status: "pending", $or: [{ buyer: user._id }, { seller: user._id }] };

        await Order.updateMany({ ...pending, paymentStatus: "paid" }, { paymentStatus: "refunded" });
        await Order.updateMany(pending, { status: "cancelled" });
    }

    res.json({
        message: blocked ? "Korisnik je blokiran." : "Korisnik je odblokiran.",
        user: { _id: user._id, isBlocked: blocked }
    });
};

// Svi oglasi, i oni čiji su prodavci blokirani (brisanje ide preko DELETE /api/products/:id)
export const getAllProducts = async (req, res) => {
    const products = await Product.find()
        .populate("seller", "name email isBlocked")
        .sort({ createdAt: -1 });

    res.json({ products });
};
