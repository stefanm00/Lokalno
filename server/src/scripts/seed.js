// Probni podaci za prikaz aplikacije
// Pokretanje iz foldera server: npm run seed
// Prvo briše stare probne naloge (@lokalno.test) i sve njihovo, ostalo ne dira
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Rating from "../models/Rating.js";
import { uploadsDir, deleteImage } from "../utils/images.js";

dotenv.config();

const PASSWORD = "lozinka123";

// Prodavci sa koordinatama mesta i oglasima
const sellers = [
    {
        name: "Milica Petrović",
        email: "milica@lokalno.test",
        phone: "+381 64 123 4567",
        city: "Čačak",
        lat: 43.8914,
        lng: 20.3497,
        products: [
            { name: "Livadski med", category: "med", price: 1200, unit: "kg", description: "Med sa livada oko Čačka, bez dodataka.", offersDelivery: true, offersOnlinePayment: true },
            { name: "Bagremov med", category: "med", price: 1400, unit: "kg", description: "Svetao i blag, ovogodišnji.", offersDelivery: true, offersOnlinePayment: true },
            { name: "Kajmak", category: "mlecni-proizvodi", price: 1800, unit: "kg", description: "Mladi kajmak od kravljeg mleka.", offersDelivery: false, offersOnlinePayment: false },
            { name: "Domaći sir", category: "mlecni-proizvodi", price: 900, unit: "kg", description: "Kravlji sir, mladi.", offersDelivery: false, offersOnlinePayment: false }
        ]
    },
    {
        name: "Dragan Jovanović",
        email: "dragan@lokalno.test",
        phone: "+381 63 222 3344",
        city: "Novi Sad",
        lat: 45.2671,
        lng: 19.8335,
        products: [
            { name: "Paradajz", category: "povrce", price: 180, unit: "kg", description: "Iz plastenika, bez prskanja.", offersDelivery: true, offersOnlinePayment: false },
            { name: "Paprika", category: "povrce", price: 200, unit: "kg", description: "Babura, crvena i žuta.", offersDelivery: true, offersOnlinePayment: false },
            { name: "Jabuke ajdared", category: "voce", price: 120, unit: "kg", description: "Iz voćnjaka kod Futoga.", offersDelivery: true, offersOnlinePayment: true }
        ]
    },
    {
        name: "Jovana Nikolić",
        email: "jovana@lokalno.test",
        phone: "+381 65 444 5566",
        city: "Niš",
        lat: 43.3209,
        lng: 21.8958,
        products: [
            { name: "Domaća jaja", category: "jaja", price: 25, unit: "kom", description: "Od kokošaka iz slobodnog uzgoja.", offersDelivery: false, offersOnlinePayment: false },
            { name: "Suva kobasica", category: "meso", price: 1600, unit: "kg", description: "Sušena na dimu, po starom receptu.", offersDelivery: true, offersOnlinePayment: true },
            { name: "Domaće mleko", category: "mlecni-proizvodi", price: 100, unit: "l", description: "Kravlje, sveže svako jutro.", offersDelivery: false, offersOnlinePayment: false }
        ]
    },
    {
        name: "Nikola Ilić",
        email: "nikola@lokalno.test",
        phone: "+381 60 777 8899",
        city: "Subotica",
        lat: 46.1003,
        lng: 19.6658,
        products: [
            { name: "Pletena korpa", category: "zanatski-proizvodi", price: 1500, unit: "kom", description: "Ručno pletena od pruća.", offersDelivery: true, offersOnlinePayment: true },
            { name: "Drvena daska za sečenje", category: "zanatski-proizvodi", price: 1100, unit: "kom", description: "Od orahovog drveta.", offersDelivery: true, offersOnlinePayment: true },
            { name: "Domaći ajvar", category: "ostalo", price: 650, unit: "pakovanje", description: "Tegla od 720 g.", offersDelivery: true, offersOnlinePayment: false }
        ]
    }
];

const others = [
    { name: "Ana Marković", email: "kupac@lokalno.test", phone: "+381 61 555 6677", city: "Beograd" },
    { name: "Administrator", email: "admin@lokalno.test", phone: "+381 11 123 4567", city: "Beograd", role: "admin" }
];

// Boja slike po kategoriji
const COLORS = {
    "voce": "#c0392b",
    "povrce": "#27ae60",
    "meso": "#8e3b2f",
    "mlecni-proizvodi": "#5d8aa8",
    "jaja": "#d4a017",
    "med": "#e1a32a",
    "zanatski-proizvodi": "#7b5e3b",
    "ostalo": "#6c757d"
};

// Jednostavna slika: obojena podloga sa nazivom
const makeImage = (product) => {
    const fileName = `${randomUUID()}.svg`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
<rect width="600" height="400" fill="${COLORS[product.category]}"/>
<text x="300" y="215" font-family="Arial" font-size="40" fill="#fff" text-anchor="middle">${product.name}</text>
</svg>`;

    fs.writeFileSync(path.join(uploadsDir, fileName), svg);
    return `/uploads/${fileName}`;
};

// Brisanje starih probnih podataka
const removeOld = async () => {
    const oldUsers = await User.find({ email: /@lokalno\.test$/ });
    const ids = oldUsers.map((user) => user._id);
    const oldProducts = await Product.find({ seller: { $in: ids } });

    for (const product of oldProducts) {
        await deleteImage(product.image);
    }

    const productIds = oldProducts.map((product) => product._id);
    await User.updateMany({}, { $pull: { savedProducts: { $in: productIds } } });
    await Product.deleteMany({ seller: { $in: ids } });
    await Order.deleteMany({ $or: [{ buyer: { $in: ids } }, { seller: { $in: ids } }] });
    await Rating.deleteMany({ $or: [{ buyer: { $in: ids } }, { seller: { $in: ids } }] });
    await User.deleteMany({ _id: { $in: ids } });

    console.log(`Obrisano starih probnih naloga: ${ids.length}, oglasa: ${oldProducts.length}`);
};

await connectDB();
await removeOld();

const password = await bcrypt.hash(PASSWORD, 10);
const created = {};
let productCount = 0;

for (const seller of sellers) {
    const user = await User.create({ name: seller.name, email: seller.email, password, phone: seller.phone, city: seller.city });
    created[seller.email] = user;

    // Oglasi malo pomereni od centra mesta, da se markeri ne preklapaju
    for (const [i, product] of seller.products.entries()) {
        await Product.create({
            ...product,
            city: seller.city,
            location: { lat: seller.lat + (i - 1) * 0.01, lng: seller.lng + (i % 2) * 0.012 },
            image: makeImage(product),
            seller: user._id
        });
        productCount++;
    }
}

for (const other of others) {
    created[other.email] = await User.create({ ...other, password });
}

// Nekoliko ocena
const buyer = created["kupac@lokalno.test"]._id;
await Rating.create([
    { seller: created["milica@lokalno.test"]._id, buyer, value: 1 },
    { seller: created["dragan@lokalno.test"]._id, buyer, value: 1 },
    { seller: created["jovana@lokalno.test"]._id, buyer, value: -1 },
    { seller: created["milica@lokalno.test"]._id, buyer: created["dragan@lokalno.test"]._id, value: 1 }
]);

console.log(`Ubačeno naloga: ${Object.keys(created).length}, oglasa: ${productCount}`);
console.log(`Lozinka za sve probne naloge: ${PASSWORD}`);

await mongoose.disconnect();
