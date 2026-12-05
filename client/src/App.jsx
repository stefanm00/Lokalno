import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductDetailsPage from "./pages/ProductDetailsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

const App = () => {
    return (
        <>
            <Navbar />
            <main className="container">
                <Routes>
                    <Route path="/" element={<ProductsPage />} />
                    <Route path="/oglasi/:id" element={<ProductDetailsPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
        </>
    );
};

export default App;
