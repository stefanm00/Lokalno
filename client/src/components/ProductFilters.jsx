import { useSearchParams } from "react-router";
import { CATEGORIES } from "../constants.js";

// Filteri su u adresi, pa radi i dugme "nazad"
const ProductFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const handleSubmit = (event) => {
        event.preventDefault();
        const params = {};

        for (const [key, value] of new FormData(event.target)) {
            if (value.trim()) params[key] = value.trim();
        }

        setSearchParams(params);
    };

    return (
        // key ponovo iscrtava formu kada se adresa promeni
        <form className="filters" key={searchParams.toString()} onSubmit={handleSubmit}>
            <input
                name="search"
                placeholder="Naziv proizvoda"
                aria-label="Naziv proizvoda"
                defaultValue={searchParams.get("search") || ""}
            />
            <input
                name="city"
                placeholder="Mesto"
                aria-label="Mesto"
                defaultValue={searchParams.get("city") || ""}
            />
            <select
                name="category"
                aria-label="Kategorija"
                defaultValue={searchParams.get("category") || ""}
            >
                <option value="">Sve kategorije</option>
                {Object.entries(CATEGORIES).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </select>
            <button type="submit">Pretraži</button>
            <button type="button" className="secondary" onClick={() => setSearchParams({})}>
                Poništi
            </button>
        </form>
    );
};

export default ProductFilters;
