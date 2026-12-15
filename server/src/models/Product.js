import mongoose from "mongoose";

export const CATEGORIES = [
    "voce",
    "povrce",
    "meso",
    "mlecni-proizvodi",
    "jaja",
    "med",
    "zanatski-proizvodi",
    "ostalo"
];

export const UNITS = ["kg", "l", "kom", "pakovanje"];

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Naziv je obavezan."],
            trim: true,
            maxlength: [100, "Naziv može imati najviše 100 karaktera."]
        },
        description: {
            type: String,
            trim: true,
            maxlength: [1000, "Opis može imati najviše 1000 karaktera."]
        },
        price: {
            type: Number,
            required: [true, "Cena je obavezna."],
            min: [1, "Cena mora biti najmanje 1 dinar."],
            cast: "Cena mora biti broj."
        },
        unit: {
            type: String,
            enum: { values: UNITS, message: "Izabrana jedinica mere ne postoji." },
            default: "kom"
        },
        category: {
            type: String,
            required: [true, "Kategorija je obavezna."],
            enum: { values: CATEGORIES, message: "Izabrana kategorija ne postoji." }
        },
        city: {
            type: String,
            required: [true, "Mesto je obavezno."],
            trim: true,
            maxlength: [100, "Mesto može imati najviše 100 karaktera."]
        },
        // Koordinate za prikaz na mapi
        location: {
            lat: {
                type: Number,
                required: [true, "Geografska širina je obavezna."],
                min: [-90, "Geografska širina nije ispravna."],
                max: [90, "Geografska širina nije ispravna."],
                cast: "Geografska širina mora biti broj."
            },
            lng: {
                type: Number,
                required: [true, "Geografska dužina je obavezna."],
                min: [-180, "Geografska dužina nije ispravna."],
                max: [180, "Geografska dužina nije ispravna."],
                cast: "Geografska dužina mora biti broj."
            }
        },
        image: {
            type: String,
            required: [true, "Slika je obavezna."]
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        offersDelivery: {
            type: Boolean,
            default: false
        },
        offersOnlinePayment: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

// Online plaćanje je moguće samo uz dostavu
productSchema.pre("validate", function () {
    if (this.offersOnlinePayment && !this.offersDelivery) {
        this.invalidate("offersOnlinePayment", "Online plaćanje je moguće samo uz dostavu.");
    }
});

const Product = mongoose.model("Product", productSchema);

export default Product;
