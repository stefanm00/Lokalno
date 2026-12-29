// Provera telefona, ista za nalog i za narudžbinu
// Cifre, +, razmak, /, -, zagrade i bar 6 cifara
export const phoneValidator = {
    validator: (value) => /^\+?[0-9 ()/-]+$/.test(value) && value.replace(/\D/g, "").length >= 6,
    message: "Telefon nije ispravan."
};
