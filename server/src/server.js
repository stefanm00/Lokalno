
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import sellerRoutes from "./routes/sellerRoutes.js";
import savedRoutes from "./routes/savedRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { uploadsDir } from "./utils/images.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(express.json());

// Test ruta
app.get("/", (req, res) => {
    res.json({
        message: "Lokalno API server radi!"
    });
});

// Slike oglasa
app.use("/uploads", express.static(uploadsDir));

// Rute za prijavu i registraciju
app.use("/api/auth", authRoutes);

// Rute za oglase
app.use("/api/products", productRoutes);

// Rute za prodavce (kontakt i ocene)
app.use("/api/sellers", sellerRoutes);

// Rute za sačuvane oglase
app.use("/api/saved", savedRoutes);

// Rute za narudžbine
app.use("/api/orders", orderRoutes);

// Rute za administratora
app.use("/api/admin", adminRoutes);

// Obrada grešaka (mora da stoji posle svih ruta)
app.use(notFound);
app.use(errorHandler);

// Pokretanje servera
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, (error) => {
        if (error) {
            console.error("Greška pri pokretanju servera:", error.message);
            process.exit(1);
        }

        console.log(`Server je pokrenut na portu ${PORT}`);
    });
};

startServer();

