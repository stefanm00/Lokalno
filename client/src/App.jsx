import { Route, Routes } from "react-router";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductDetailsPage from "./pages/ProductDetailsPage.jsx";
import MyProductsPage from "./pages/MyProductsPage.jsx";
import NewProductPage from "./pages/NewProductPage.jsx";
import EditProductPage from "./pages/EditProductPage.jsx";
import MapPage from "./pages/MapPage.jsx";
import SavedProductsPage from "./pages/SavedProductsPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import MyOrdersPage from "./pages/MyOrdersPage.jsx";
import ReceivedOrdersPage from "./pages/ReceivedOrdersPage.jsx";
import SellerPage from "./pages/SellerPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

const App = () => {
    return (
        <>
            <Navbar />
            <main className="container">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/o-sajtu" element={<AboutPage />} />
                    <Route path="/prodavnica" element={<ProductsPage />} />
                    <Route path="/mapa" element={<MapPage />} />
                    <Route path="/oglasi/:id" element={<ProductDetailsPage />} />
                    <Route path="/prodavci/:id" element={<SellerPage />} />
                    <Route path="/prijava" element={<LoginPage />} />
                    <Route path="/registracija" element={<RegisterPage />} />
                    <Route path="/nalog" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
                    <Route path="/moji-oglasi" element={<ProtectedRoute><MyProductsPage /></ProtectedRoute>} />
                    <Route path="/oglasi/novi" element={<ProtectedRoute><NewProductPage /></ProtectedRoute>} />
                    <Route path="/oglasi/:id/izmena" element={<ProtectedRoute><EditProductPage /></ProtectedRoute>} />
                    <Route path="/sacuvani" element={<ProtectedRoute><SavedProductsPage /></ProtectedRoute>} />
                    <Route path="/korpa" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
                    <Route path="/narudzbine" element={<ProtectedRoute><MyOrdersPage /></ProtectedRoute>} />
                    <Route path="/primljene-narudzbine" element={<ProtectedRoute><ReceivedOrdersPage /></ProtectedRoute>} />
                    <Route path="/admin" element={<ProtectedRoute admin><AdminPage /></ProtectedRoute>} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
};

export default App;
