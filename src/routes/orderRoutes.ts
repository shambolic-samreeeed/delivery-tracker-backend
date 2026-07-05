import express from "express";
import { createOrder, getOrders } from "../controllers/orderController";
import { verifyToken } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/roleMiddleware";

const router = express.Router();

router.post('/', verifyToken, authorize('SELLER'), createOrder);
router.get('/', verifyToken, authorize('SELLER'), getOrders);

export default router;