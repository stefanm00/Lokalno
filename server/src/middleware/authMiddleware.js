import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Propušta samo prijavljene korisnike
export const protect = async (req, res, next) => {
    // Token stiže u zaglavlju: Authorization: Bearer <token>
    const [type, token] = (req.headers.authorization || "").split(" ");

    if (type !== "Bearer" || !token) {
        res.status(401).json({ message: "Niste prijavljeni." });
        return;
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        res.status(401).json({ message: "Prijava je istekla ili nije ispravna." });
        return;
    }

    // Korisnika čitamo iz baze, da blokiranje važi odmah
    const user = await User.findById(decoded.id);

    if (!user) {
        res.status(401).json({ message: "Korisnik ne postoji." });
        return;
    }

    if (user.isBlocked) {
        // Šifra omogućava klijentu da prepozna blokadu i odjavi korisnika
        res.status(403).json({ message: "Vaš nalog je blokiran.", code: "ACCOUNT_BLOCKED" });
        return;
    }

    req.user = user;
    next();
};

// Koristi se posle protect, propušta samo admina
export const adminOnly = (req, res, next) => {
    if (req.user.role !== "admin") {
        res.status(403).json({ message: "Nemate administratorska prava." });
        return;
    }

    next();
};
