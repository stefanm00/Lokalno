import mongoose from "mongoose";

// Ocena prodavca: 1 je lajk, -1 dislajk
const ratingSchema = new mongoose.Schema(
    {
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        buyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        value: {
            type: Number,
            enum: [1, -1],
            required: true
        }
    },
    { timestamps: true }
);

// Jedan korisnik može imati samo jednu ocenu za istog prodavca
ratingSchema.index({ seller: 1, buyer: 1 }, { unique: true });

const Rating = mongoose.model("Rating", ratingSchema);

export default Rating;
