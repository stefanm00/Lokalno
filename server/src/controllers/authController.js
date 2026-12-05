import bcrypt from "bcrypt";
import User from "../models/User.js";

// Registracija novog korisnika
export const register = async (req, res) => {
    // Uzimamo samo dozvoljena polja, da niko ne može sam sebi da dodeli ulogu admina
    const { name, email, password, phone, city } = req.body || {};

    if (typeof password !== "string" || password.length < 6) {
        res.status(400).json({ message: "Lozinka mora imati najmanje 6 karaktera." });
        return;
    }

    if (typeof email !== "string") {
        res.status(400).json({ message: "Email je obavezan." });
        return;
    }

    const existingUser = await User.findOne({ email: email.trim().toLowerCase() });

    if (existingUser) {
        res.status(400).json({ message: "Korisnik sa ovim emailom već postoji." });
        return;
    }

    // U bazu se upisuje samo heš lozinke
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
        city
    });

    res.status(201).json({
        message: "Registracija je uspela.",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            city: user.city,
            role: user.role
        }
    });
};
