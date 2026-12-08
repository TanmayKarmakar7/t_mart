import express from "express";
import { protect, admin } from "../middleware/auth.middleware.js";
import { getAdminStats } from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/", protect, admin, getAdminStats);


export default router;