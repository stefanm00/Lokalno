// Pretraga bez razlike u velikim/malim slovima i kvačicama (kao na serveru u utils/search.js)
const normalize = (text) =>
    (text || "")
        .toLowerCase()
        .replace(/[čć]/g, "c")
        .replace(/š/g, "s")
        .replace(/ž/g, "z")
        .replace(/đ/g, "dj");

// Tačno ako bilo koje od polja sadrži traženi tekst
export const matchesSearch = (search, ...fields) => {
    const text = normalize(search.trim());
    return !text || fields.some((field) => normalize(field).includes(text));
};
