import { Router } from "express";
import {
  createQuestion,
  deleteQuestion,
  getQuestionsByExam,
  updateQuestion,
} from "../controllers/questionController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/exam/:examId", protect, getQuestionsByExam);
router.post("/exam/:examId", protect, requireAdmin, createQuestion);
router.put("/:id", protect, requireAdmin, updateQuestion);
router.delete("/:id", protect, requireAdmin, deleteQuestion);

export default router;
