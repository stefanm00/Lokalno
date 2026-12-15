// Vrednosti moraju da se poklapaju sa listom u server/src/models/Product.js
export const CATEGORIES = {
    "voce": "Voće",
    "povrce": "Povrće",
    "meso": "Meso",
    "mlecni-proizvodi": "Mlečni proizvodi",
    "jaja": "Jaja",
    "med": "Med",
    "zanatski-proizvodi": "Zanatski proizvodi",
    "ostalo": "Ostalo"
};

export const UNITS = ["kg", "l", "kom", "pakovanje"];

export const formatPrice = (product) =>
    `${product.price.toLocaleString("sr-Latn-RS")} din / ${product.unit}`;

// Najviše dve decimale (npr. 0,5 kg × 12,35 din)
export const formatMoney = (amount) =>
    `${amount.toLocaleString("sr-Latn-RS", { maximumFractionDigits: 2 })} din`;

// Korak za količinu: težina i zapremina po pola, ostalo po komad
export const quantityStep = (unit) => (unit === "kg" || unit === "l" ? 0.5 : 1);

export const MAX_QUANTITY = 1000;

// Nazivi iz server/src/models/Order.js
export const STATUS_LABELS = {
    pending: "Na čekanju",
    accepted: "Prihvaćena",
    rejected: "Odbijena",
    cancelled: "Otkazana",
    completed: "Završena"
};

export const DELIVERY_LABELS = { pickup: "Lično preuzimanje", delivery: "Dostava" };
export const PAYMENT_LABELS = { cash: "Gotovinom", online: "Online" };
export const PAYMENT_STATUS_LABELS = { unpaid: "nije plaćeno", paid: "plaćeno", refunded: "vraćeno" };
