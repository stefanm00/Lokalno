// Viber i WhatsApp traže broj sa pozivnim brojem države (063... postaje 38163...)
export const toInternational = (phone) => {
    const digits = phone.replace(/\D/g, "");

    if (phone.trim().startsWith("+")) return digits;
    if (digits.startsWith("00")) return digits.slice(2);
    if (digits.startsWith("0")) return `381${digits.slice(1)}`;

    return digits;
};
