import Product from "../models/Product.js";
import User from "../models/User.js";
import { PUBLIC_SELLER } from "./productController.js";

// Sačuvani oglasi (obrisani se ne vraćaju)
export const getSaved = async (req, res) => {
    const user = await User.findById(req.user._id).populate({
        path: "savedProducts",
        populate: PUBLIC_SELLER
    });

    // Bez oglasa blokiranih prodavaca
    res.json({ products: user.savedProducts.filter((product) => product.seller) });
};

export const saveProduct = async (req, res) => {
    if (!(await Product.exists({ _id: req.params.productId }))) {
        res.status(404).json({ message: "Oglas nije pronađen." });
        return;
    }

    // $addToSet ne dodaje isti oglas dva puta
    await User.updateOne({ _id: req.user._id }, { $addToSet: { savedProducts: req.params.productId } });

    res.json({ message: "Oglas je sačuvan." });
};

export const removeSaved = async (req, res) => {
    await User.updateOne({ _id: req.user._id }, { $pull: { savedProducts: req.params.productId } });

    res.json({ message: "Oglas je uklonjen iz sačuvanih." });
};
