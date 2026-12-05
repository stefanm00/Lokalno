import bcrypt from "bcrypt";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// Podaci o korisniku koji smeju da se pošalju klijentu
const userData = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    city: user.city,
    role: user.role
});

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
        token: generateToken(user._id),
        user: userData(user)
    });
};

// Prijava korisnika
export const login = async (req, res) => {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || typeof password !== "string") {
        res.status(400).json({ message: "Email i lozinka su obavezni." });
        return;
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

    // Ista poruka u oba slučaja, da se ne otkriva koji emailovi postoje
    if (!user || !(await bcrypt.compare(password, user.password))) {
        res.status(401).json({ message: "Pogrešan email ili lozinka." });
        return;
    }

    if (user.isBlocked) {
        res.status(403).json({ message: "Vaš nalog je blokiran." });
        return;
    }

    res.json({
        message: "Prijava je uspela.",
        token: generateToken(user._id),
        user: userData(user)
    });
};

// Podaci o trenutno prijavljenom korisniku
export const getMe = (req, res) => {
    res.json({ user: userData(req.user) });
};
