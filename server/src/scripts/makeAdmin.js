// Dodeljuje ulogu administratora postojećem korisniku
// Pokretanje iz foldera server: npm run make-admin -- korisnik@primer.com
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
    console.error("Navedite email: npm run make-admin -- korisnik@primer.com");
    process.exit(1);
}

await connectDB();

const result = await User.updateOne({ email }, { role: "admin", isBlocked: false });

console.log(result.matchedCount ? `Korisnik ${email} je sada administrator.` : `Korisnik ${email} ne postoji.`);

await mongoose.disconnect();
