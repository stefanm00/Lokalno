import express from "express";
import {
    createOrders,
    getMyOrders,
    getReceivedOrders,
    getPendingCount,
    acceptOrder,
    rejectOrder,
    cancelOrder,
    completeOrder
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Sve rute su samo za prijavljene
router.use(protect);

router.post("/", createOrders);
router.get("/mine", getMyOrders); // kupac
router.get("/received", getReceivedOrders); // prodavac
router.get("/received/count", getPendingCount); // broj na čekanju

router.put("/:id/accept", acceptOrder);
router.put("/:id/reject", rejectOrder);
router.put("/:id/cancel", cancelOrder);
router.put("/:id/complete", completeOrder);

export default router;
