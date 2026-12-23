import mongoose from "mongoose";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { deleteImage } from "../utils/images.js";
import { buildSearchRegex } from "../utils/search.js";

const FIELDS = [
    "name",
    "description",
    "price",
    "unit",
    "category",
    "city",
    "offersDelivery",
    "offersOnlinePayment"
];

// Samo dozvoljena polja (seller ne može da se pošalje)
const applyData = (product, req) => {
    const body = req.body || {};

    for (const field of FIELDS) {
        if (body[field] !== undefined) {
            product[field] = body[field];
        }
    }

    if (body.lat !== undefined) product.location.lat = body.lat;
    if (body.lng !== undefined) product.location.lng = body.lng;
    if (req.file) product.image = `/uploads/${req.file.filename}`;
};

// Filter za bazu, npr. ?search=med&city=cacak
const buildFilter = (query) => {
    // Samo tekst (ponovljen parametar dolazi kao niz)
    const getText = (value) => (typeof value === "string" ? value.trim().slice(0, 100) : "");

    const search = getText(query.search);
    const city = getText(query.city);
    const category = getText(query.category);
    const filter = {};

    if (search) filter.name = buildSearchRegex(search);
    if (city) filter.city = buildSearchRegex(city, true);
    if (category) filter.category = category;

    // ?ids=id1,id2 -> samo ti oglasi (osvežavanje korpe)
    if (typeof query.ids === "string") {
        const ids = query.ids.split(",").filter((id) => mongoose.isValidObjectId(id));
        filter._id = { $in: ids.slice(0, 50) };
    }

    return filter;
};

// Javno samo ime i mesto prodavca, blokiran prodavac je null
export const PUBLIC_SELLER = {
    path: "seller",
    select: "name city",
    match: { isBlocked: { $ne: true } }
};

// Svi oglasi, sa pretragom i filterima
export const getProducts = async (req, res) => {
    // Oglasi blokiranih prodavaca se ne prikazuju
    const blockedIds = await User.distinct("_id", { isBlocked: true });
    const filter = { ...buildFilter(req.query), seller: { $nin: blockedIds } };

    // ?seller=id -> samo oglasi tog prodavca (stranica prodavca)
    if (mongoose.isValidObjectId(req.query.seller)) filter.seller.$eq = req.query.seller;

    const query = Product.find(filter).populate(PUBLIC_SELLER).sort({ createdAt: -1 });

    // ?limit=4 za početnu
    const limit = Number(req.query.limit);
    if (Number.isInteger(limit) && limit > 0 && limit <= 50) query.limit(limit);

    const products = await query;

    res.json({ products });
};

// Oglasi prijavljenog korisnika
export const getMyProducts = async (req, res) => {
    const products = await Product.find({ seller: req.user._id }).sort({ createdAt: -1 });

    res.json({ products });
};

export const getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id).populate(PUBLIC_SELLER);

    if (!product || !product.seller) {
        res.status(404).json({ message: "Oglas nije pronađen." });
        return;
    }

    res.json({ product });
};

export const createProduct = async (req, res) => {
    const product = new Product({ seller: req.user._id });

    applyData(product, req);
    await product.save();

    res.status(201).json({ message: "Oglas je dodat.", product });
};

export const updateProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404).json({ message: "Oglas nije pronađen." });
        return;
    }

    if (!product.seller.equals(req.user._id)) {
        res.status(403).json({ message: "Možete menjati samo svoje oglase." });
        return;
    }

    const oldImage = product.image;

    applyData(product, req);
    await product.save();

    // Stara slika se briše tek posle uspešne izmene
    if (req.file) {
        await deleteImage(oldImage);
    }

    res.json({ message: "Oglas je izmenjen.", product });
};

export const deleteProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404).json({ message: "Oglas nije pronađen." });
        return;
    }

    // Oglas može da obriše vlasnik ili admin
    if (!product.seller.equals(req.user._id) && req.user.role !== "admin") {
        res.status(403).json({ message: "Nemate pravo da obrišete ovaj oglas." });
        return;
    }

    await product.deleteOne();
    await deleteImage(product.image);

    res.json({ message: "Oglas je obrisan." });
};
