import express from "express";
import {
    getProducts,
    getMyProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadImage } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/mine", protect, getMyProducts); // mora pre "/:id"
router.get("/:id", getProductById);

router.post("/", protect, uploadImage, createProduct);
router.put("/:id", protect, uploadImage, updateProduct);
router.delete("/:id", protect, deleteProduct);

export default router;
