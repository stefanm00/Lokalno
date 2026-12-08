import { useSearchParams } from "react-router";
import AdminProducts from "../components/AdminProducts.jsx";
import AdminUsers from "../components/AdminUsers.jsx";

const AdminPage = () => {
    // Izabrana kartica je u adresi (?prikaz=oglasi), pa ostaje i posle osvežavanja
    const [searchParams, setSearchParams] = useSearchParams();
    const tab = searchParams.get("prikaz") === "oglasi" ? "oglasi" : "korisnici";

    const tabButton = (value, text) => (
        <button
            type="button"
            className={tab === value ? "" : "secondary"}
            onClick={() => setSearchParams({ prikaz: value })}
        >
            {text}
        </button>
    );

    return (
        <>
            <h1>Administracija</h1>
            <div className="row tabs">
                {tabButton("korisnici", "Korisnici")}
                {tabButton("oglasi", "Oglasi")}
            </div>

            {tab === "korisnici" ? <AdminUsers /> : <AdminProducts />}
        </>
    );
};

export default AdminPage;
