import { Router } from "express";
import {
  getAllResults,
  getMyResults,
  getResultById,
  getResultsByUser,
  submitExam,
} from "../controllers/resultController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/submit", protect, submitExam);
router.get("/me", protect, getMyResults);
router.get("/users/:userId", protect, requireAdmin, getResultsByUser);
router.get("/", protect, requireAdmin, getAllResults);
router.get("/:id", protect, getResultById);

export default router;
