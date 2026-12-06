import express from "express";
import {
    getSeller,
    getContact,
    getMyRating,
    setRating
} from "../controllers/sellerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", getSeller);
router.get("/:id/contact", protect, getContact);
router.get("/:id/rating/mine", protect, getMyRating);
router.put("/:id/rating", protect, setRating);

export default router;
