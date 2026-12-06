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
