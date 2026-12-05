import jwt from "jsonwebtoken";

// U token upisujemo samo id korisnika
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export default generateToken;
