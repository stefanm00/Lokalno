import useFetch from "../hooks/useFetch.js";
import { toInternational } from "../utils/phone.js";

const SellerContact = ({ sellerId }) => {
    const { data, error, loading } = useFetch(`/api/sellers/${sellerId}/contact`);

    if (loading) return <p>Učitavanje kontakta...</p>;
    if (error) return <p className="error">{error}</p>;

    const { phone, email } = data.contact;
    const number = phone ? toInternational(phone) : "";

    return (
        <div className="contact">
            {number && (
                <>
                    <a href={`tel:+${number}`}>Pozovi {phone}</a>
                    <a href={`viber://chat?number=%2B${number}`}>Viber</a>
                    <a href={`https://wa.me/${number}`} target="_blank" rel="noreferrer">WhatsApp</a>
                </>
            )}
            <a href={`mailto:${email}`}>{email}</a>
        </div>
    );
};

export default SellerContact;
