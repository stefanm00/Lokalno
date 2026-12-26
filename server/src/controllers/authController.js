import bcrypt from "bcrypt";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// Šta se šalje klijentu (bez lozinke)
const userData = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    city: user.city,
    role: user.role
});

// Registracija
export const register = async (req, res) => {
    // Samo ova polja, da niko sebi ne dodeli ulogu admina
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

    // Hešovanje lozinke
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

// Prijava
export const login = async (req, res) => {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || typeof password !== "string") {
        res.status(400).json({ message: "Email i lozinka su obavezni." });
        return;
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

    // Ista poruka, da se ne vidi koji email postoji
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

// Izmena profila (email i lozinka se ovde ne menjaju)
export const updateMe = async (req, res) => {
    const { name, phone, city } = req.body || {};
    const user = req.user;

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (city !== undefined) user.city = city;

    // save() proverava pravila iz modela (obavezno ime, dužine)
    await user.save();

    res.json({ message: "Podaci su sačuvani.", user: userData(user) });
};

// Promena lozinke (traži se i stara lozinka)
export const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body || {};

    if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
        res.status(400).json({ message: "Stara i nova lozinka su obavezne." });
        return;
    }

    if (newPassword.length < 6) {
        res.status(400).json({ message: "Nova lozinka mora imati najmanje 6 karaktera." });
        return;
    }

    // req.user nema lozinku, zato se čita ponovo
    const user = await User.findById(req.user._id).select("+password");

    // 400, a ne 401 -> klijent ne odjavljuje korisnika
    if (!(await bcrypt.compare(currentPassword, user.password))) {
        res.status(400).json({ message: "Stara lozinka nije tačna." });
        return;
    }

    user.password = await bcrypt.hash(newPassword, 10);
    // Proverava se samo lozinka (stari nalozi možda nemaju telefon)
    await user.save({ validateModifiedOnly: true });

    res.json({ message: "Lozinka je promenjena." });
};
