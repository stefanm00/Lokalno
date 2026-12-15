import { useState } from "react";
import { API_URL } from "../api.js";
import { CATEGORIES, UNITS } from "../constants.js";
import LocationPicker from "./LocationPicker.jsx";
import SubmitForm from "./SubmitForm.jsx";

// Ista forma služi za dodavanje i za izmenu oglasa
const ProductForm = ({ product, defaultCity, onSubmit, buttonText }) => {
    const [delivery, setDelivery] = useState(product?.offersDelivery || false);
    const [onlinePayment, setOnlinePayment] = useState(product?.offersOnlinePayment || false);

    const [lat, setLat] = useState(product?.location.lat ?? "");
    const [lng, setLng] = useState(product?.location.lng ?? "");

    const pickLocation = (newLat, newLng) => {
        setLat(newLat);
        setLng(newLng);
    };

    const handleSubmit = (values, formData) => {
        // Neoznačeno polje se inače ne šalje, pa server ne bi znao da je isključeno
        formData.set("offersDelivery", delivery);
        formData.set("offersOnlinePayment", delivery && onlinePayment);

        // Pri izmeni slika nije obavezna
        if (!formData.get("image").size) formData.delete("image");

        return onSubmit(formData);
    };

    return (
        <SubmitForm onSubmit={handleSubmit} buttonText={buttonText}>
            <label>
                Naziv
                <input name="name" maxLength={100} defaultValue={product?.name} required />
            </label>
            <label>
                Opis
                <textarea name="description" rows={4} maxLength={1000} defaultValue={product?.description} />
            </label>
            <label>
                Cena (din)
                <input name="price" type="number" min="1" step="0.01" defaultValue={product?.price} required />
            </label>
            <label>
                Jedinica mere
                <select name="unit" defaultValue={product?.unit || "kom"}>
                    {UNITS.map((unit) => (
                        <option key={unit} value={unit}>{unit}</option>
                    ))}
                </select>
            </label>
            <label>
                Kategorija
                <select name="category" defaultValue={product?.category || ""} required>
                    <option value="">Izaberite kategoriju</option>
                    {Object.entries(CATEGORIES).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                    ))}
                </select>
            </label>
            <label>
                Mesto
                <input name="city" maxLength={100} defaultValue={product?.city || defaultCity} required />
            </label>
            <p className="hint">Kliknite na mapu da izaberete lokaciju.</p>
            <LocationPicker lat={lat} lng={lng} onPick={pickLocation} />
            <label>
                Geografska širina
                <input name="lat" type="number" min="-90" max="90" step="any" value={lat} onChange={(e) => setLat(e.target.value)} required />
            </label>
            <label>
                Geografska dužina
                <input name="lng" type="number" min="-180" max="180" step="any" value={lng} onChange={(e) => setLng(e.target.value)} required />
            </label>

            {product && <img className="preview" src={`${API_URL}${product.image}`} alt="Trenutna slika" />}
            <label>
                {product ? "Nova slika (nije obavezno)" : "Slika (JPG, PNG ili WEBP, do 5 MB)"}
                <input name="image" type="file" accept="image/jpeg,image/png,image/webp" required={!product} />
            </label>

            <label className="checkbox">
                <input
                    name="offersDelivery"
                    type="checkbox"
                    checked={delivery}
                    onChange={(e) => setDelivery(e.target.checked)}
                />
                Nudim dostavu
            </label>
            <label className="checkbox">
                <input
                    name="offersOnlinePayment"
                    type="checkbox"
                    checked={delivery && onlinePayment}
                    disabled={!delivery}
                    onChange={(e) => setOnlinePayment(e.target.checked)}
                />
                Nudim online plaćanje (samo uz dostavu)
            </label>
        </SubmitForm>
    );
};

export default ProductForm;
