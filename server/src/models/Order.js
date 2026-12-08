import mongoose from "mongoose";

export const STATUSES = ["pending", "accepted", "rejected", "cancelled", "completed"];

// Stavka čuva kopiju naziva i cene, da narudžbina ostane ista i kada se oglas izmeni ili obriše
const orderItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product"
        },
        name: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        unit: {
            type: String,
            required: true
        },
        quantity: {
            type: Number,
            required: true
        }
    },
    { _id: false }
);

// Jedna narudžbina uvek pripada jednom prodavcu
const orderSchema = new mongoose.Schema(
    {
        buyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        items: {
            type: [orderItemSchema],
            validate: [(items) => items.length > 0, "Narudžbina mora imati bar jedan proizvod."]
        },
        total: {
            type: Number,
            required: true
        },
        deliveryMethod: {
            type: String,
            enum: { values: ["pickup", "delivery"], message: "Način preuzimanja nije ispravan." },
            default: "pickup"
        },
        address: {
            type: String,
            trim: true,
            maxlength: [200, "Adresa može imati najviše 200 karaktera."]
        },
        // Telefon kupca, da prodavac može da ga kontaktira
        phone: {
            type: String,
            required: [true, "Telefon je obavezan."],
            trim: true,
            maxlength: [30, "Telefon nije ispravan."]
        },
        note: {
            type: String,
            trim: true,
            maxlength: [500, "Napomena može imati najviše 500 karaktera."]
        },
        paymentMethod: {
            type: String,
            enum: { values: ["cash", "online"], message: "Način plaćanja nije ispravan." },
            default: "cash"
        },
        // Plaćanje je simulacija: online narudžbina se odmah vodi kao plaćena
        paymentStatus: {
            type: String,
            enum: ["unpaid", "paid", "refunded"],
            default: "unpaid"
        },
        status: {
            type: String,
            enum: STATUSES,
            default: "pending"
        }
    },
    // optimisticConcurrency: ako dva zahteva istovremeno menjaju narudžbinu, drugi ne prolazi
    { timestamps: true, optimisticConcurrency: true }
);

orderSchema.pre("validate", function () {
    if (this.deliveryMethod === "delivery" && !this.address) {
        this.invalidate("address", "Adresa je obavezna za dostavu.");
    }

    if (this.paymentMethod === "online" && this.deliveryMethod !== "delivery") {
        this.invalidate("paymentMethod", "Online plaćanje je moguće samo uz dostavu.");
    }
});

const Order = mongoose.model("Order", orderSchema);

export default Order;
