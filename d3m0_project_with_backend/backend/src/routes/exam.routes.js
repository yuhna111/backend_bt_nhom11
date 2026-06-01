import { Router } from "express";
import {
  createExam,
  deleteExam,
  getAvailableExams,
  getExamById,
  getExams,
  startExam,
  updateExam,
} from "../controllers/examController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getExams);
router.get("/available", protect, getAvailableExams);
router.get("/:id", protect, getExamById);
router.post("/", protect, requireAdmin, createExam);
router.put("/:id", protect, requireAdmin, updateExam);
router.delete("/:id", protect, requireAdmin, deleteExam);
router.post("/:id/start", protect, startExam);

export default router;
