// Slova koja korisnici često kucaju bez kvačica
const VARIANTS = {
    c: "[cčć]",
    s: "[sš]",
    z: "[zž]",
    dj: "(?:dj|đ)"
};

// Pravi izraz za pretragu koji ne razlikuje velika/mala slova ni kvačice
export const buildSearchRegex = (text, exact = false) => {
    const pattern = text
        .toLowerCase()
        .replace(/[čć]/g, "c")
        .replace(/š/g, "s")
        .replace(/ž/g, "z")
        .replace(/đ/g, "dj")
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&") // specijalni znakovi se traže doslovno
        .replace(/dj|[csz]/g, (match) => VARIANTS[match]);

    return new RegExp(exact ? `^${pattern}$` : pattern, "i");
};
