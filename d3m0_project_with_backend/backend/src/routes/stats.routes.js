import { Router } from "express";
import { getMonthlyStats, getOverview } from "../controllers/statsController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect, requireAdmin);
router.get("/overview", getOverview);
router.get("/monthly", getMonthlyStats);

export default router;
