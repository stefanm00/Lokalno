import { useNavigate } from "react-router";
import { apiRequest } from "../api.js";
import ProductForm from "../components/ProductForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const NewProductPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Šalje se FormData jer uz podatke ide i fajl
    const createProduct = async (formData) => {
        await apiRequest("/api/products", { method: "POST", body: formData });
        navigate("/moji-oglasi");
    };

    return (
        <>
            <h1>Novi oglas</h1>
            <ProductForm defaultCity={user.city} onSubmit={createProduct} buttonText="Dodaj oglas" />
        </>
    );
};

export default NewProductPage;
