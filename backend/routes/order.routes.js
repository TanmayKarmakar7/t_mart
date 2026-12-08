import express from "express";
import { protect, admin } from '../middleware/auth.middleware.js';
import { createOrder, getOrders, myOrders, updateOrderStatus } from '../controllers/order.controller.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/my-orders', protect, myOrders);
router.get('/', protect, admin, getOrders);
router.put('/:id/status', protect, admin, updateOrderStatus);

export default router;