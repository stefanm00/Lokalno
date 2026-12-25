import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Ime je obavezno."],
            trim: true,
            maxlength: [100, "Ime može imati najviše 100 karaktera."]
        },
        email: {
            type: String,
            required: [true, "Email je obavezan."],
            unique: true,
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, "Email nije ispravan."]
        },
        password: {
            type: String,
            required: [true, "Lozinka je obavezna."],
            select: false // ne vraća se, osim uz .select("+password")
        },
        // Obavezan, glavni kontakt prodavca
        phone: {
            type: String,
            required: [true, "Telefon je obavezan."],
            trim: true,
            maxlength: [30, "Telefon nije ispravan."],
            // Cifre, +, razmak, /, -, zagrade i bar 6 cifara
            validate: {
                validator: (value) => /^\+?[0-9 ()/-]+$/.test(value) && value.replace(/\D/g, "").length >= 6,
                message: "Telefon nije ispravan."
            }
        },
        city: {
            type: String,
            trim: true,
            maxlength: [100, "Mesto može imati najviše 100 karaktera."]
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },
        isBlocked: {
            type: Boolean,
            default: false
        },
        savedProducts: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            }
        ]
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
