// Bez obzira na velika/mala slova i kvačice (kao na serveru)
const normalize = (text) =>
    (text || "")
        .toLowerCase()
        .replace(/[čć]/g, "c")
        .replace(/š/g, "s")
        .replace(/ž/g, "z")
        .replace(/đ/g, "dj");

// true ako neko od polja sadrži tekst
export const matchesSearch = (search, ...fields) => {
    const text = normalize(search.trim());
    return !text || fields.some((field) => normalize(field).includes(text));
};
