import Product from "../models/Product.js";
import User from "../models/User.js";

// Sačuvani oglasi prijavljenog korisnika (obrisani oglasi se sami izostavljaju)
export const getSaved = async (req, res) => {
    const user = await User.findById(req.user._id).populate({
        path: "savedProducts",
        populate: { path: "seller", select: "name city" }
    });

    res.json({ products: user.savedProducts });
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
