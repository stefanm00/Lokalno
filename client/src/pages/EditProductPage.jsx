import { useNavigate, useParams } from "react-router";
import { apiRequest } from "../api.js";
import ProductForm from "../components/ProductForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import useFetch from "../hooks/useFetch.js";

const EditProductPage = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const { data, error, loading } = useFetch(`/api/products/${id}`);

    if (loading) return <p>Učitavanje...</p>;
    if (error) return <p className="error">{error}</p>;

    // Server svakako proverava vlasnika, ovde se samo ne prikazuje forma
    if (data.product.seller?._id !== user.id) {
        return <p className="error">Možete menjati samo svoje oglase.</p>;
    }

    const updateProduct = async (formData) => {
        await apiRequest(`/api/products/${id}`, { method: "PUT", body: formData });
        navigate("/moji-oglasi");
    };

    return (
        <>
            <h1>Izmena oglasa</h1>
            <ProductForm product={data.product} onSubmit={updateProduct} buttonText="Sačuvaj izmene" />
        </>
    );
};

export default EditProductPage;
