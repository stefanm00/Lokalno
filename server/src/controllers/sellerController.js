import Rating from "../models/Rating.js";
import User from "../models/User.js";

// Vraća prodavca ili šalje 404 (blokirani se ne prikazuju)
const findSeller = async (req, res) => {
    const seller = await User.findById(req.params.id);

    if (!seller || seller.isBlocked) {
        res.status(404).json({ message: "Prodavac nije pronađen." });
        return null;
    }

    return seller;
};

const countRatings = async (sellerId) => {
    const [likes, dislikes] = await Promise.all([
        Rating.countDocuments({ seller: sellerId, value: 1 }),
        Rating.countDocuments({ seller: sellerId, value: -1 })
    ]);

    return { likes, dislikes };
};

// Javni podaci o prodavcu (dostupno i gostima)
export const getSeller = async (req, res) => {
    const seller = await findSeller(req, res);
    if (!seller) return;

    res.json({
        seller: { id: seller._id, name: seller.name, city: seller.city },
        ...(await countRatings(seller._id))
    });
};

// Kontakt vide samo prijavljeni korisnici
export const getContact = async (req, res) => {
    const seller = await findSeller(req, res);
    if (!seller) return;

    res.json({ contact: { phone: seller.phone, email: seller.email } });
};

export const getMyRating = async (req, res) => {
    const rating = await Rating.findOne({ seller: req.params.id, buyer: req.user._id });

    res.json({ myRating: rating?.value || 0 });
};

// value: 1 (lajk), -1 (dislajk) ili 0 (uklanjanje ocene)
export const setRating = async (req, res) => {
    const value = req.body?.value;

    if (![1, -1, 0].includes(value)) {
        res.status(400).json({ message: "Ocena nije ispravna." });
        return;
    }

    const seller = await findSeller(req, res);
    if (!seller) return;

    if (seller._id.equals(req.user._id)) {
        res.status(400).json({ message: "Ne možete oceniti sami sebe." });
        return;
    }

    const filter = { seller: seller._id, buyer: req.user._id };

    if (value === 0) {
        await Rating.deleteOne(filter);
    } else {
        await Rating.updateOne(filter, { value }, { upsert: true, runValidators: true });
    }

    res.json({ myRating: value, ...(await countRatings(seller._id)) });
};
