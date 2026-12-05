
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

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
        message: "Lokalno API server is running!"
    });
});

// Obrada grešaka (mora da stoji posle svih ruta)
app.use(notFound);
app.use(errorHandler);

// Pokretanje servera
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();

