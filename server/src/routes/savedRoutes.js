import express from "express";
import { getSaved, saveProduct, removeSaved } from "../controllers/savedController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Sve rute su samo za prijavljene
router.use(protect);

router.get("/", getSaved);
router.put("/:productId", saveProduct);
router.delete("/:productId", removeSaved);

export default router;
