import express from "express";
import { getUsers, setBlocked, getAllProducts } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Sve rute su samo za administratora
router.use(protect, adminOnly);

router.get("/users", getUsers);
router.put("/users/:id/block", setBlocked);
router.get("/products", getAllProducts);

export default router;
