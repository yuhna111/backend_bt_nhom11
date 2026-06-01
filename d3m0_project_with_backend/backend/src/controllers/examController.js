import Exam from "../models/Exam.js";
import Question from "../models/Question.js";
import Session from "../models/Session.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { fail, success } from "../utils/response.js";
import { mapExamRow, mapQuestionRow } from "../utils/examFormatter.js";

export const getExams = asyncHandler(async (req, res) => {
  const rows = await Exam.findAll(req.query);
  return success(res, rows.map(mapExamRow), "Lấy danh sách kỳ thi thành công");
});

export const getAvailableExams = asyncHandler(async (req, res) => {
  const rows = await Exam.findAvailable();
  return success(res, rows.map(mapExamRow), "Lấy danh sách kỳ thi khả dụng thành công");
});

export const getExamById = asyncHandler(async (req, res) => {
  const exam = await Exam.findById(req.params.id);
  if (!exam) return fail(res, "Không tìm thấy kỳ thi", 404);

  return success(res, mapExamRow(exam), "Lấy chi tiết kỳ thi thành công");
});

export const createExam = asyncHandler(async (req, res) => {
  if (!req.body.name || !req.body.subject) {
    return fail(res, "Tên kỳ thi và môn học là bắt buộc", 400);
  }

  const exam = await Exam.create(req.body, req.user.id);
  return success(res, mapExamRow(exam), "Tạo kỳ thi thành công", 201);
});

export const updateExam = asyncHandler(async (req, res) => {
  const existed = await Exam.findById(req.params.id);
  if (!existed) return fail(res, "Không tìm thấy kỳ thi", 404);

  const exam = await Exam.update(req.params.id, req.body);
  return success(res, mapExamRow(exam), "Cập nhật kỳ thi thành công");
});

export const deleteExam = asyncHandler(async (req, res) => {
  const existed = await Exam.findById(req.params.id);
  if (!existed) return fail(res, "Không tìm thấy kỳ thi", 404);

  await Exam.delete(req.params.id);
  return success(res, null, "Xóa kỳ thi thành công");
});

export const startExam = asyncHandler(async (req, res) => {
  const exam = await Exam.findById(req.params.id);
  if (!exam) return fail(res, "Không tìm thấy kỳ thi", 404);
  if (exam.status === "ended") return fail(res, "Kỳ thi đã kết thúc", 400);

  const questions = await Question.findByExamId(req.params.id);
  if (!questions.length) return fail(res, "Kỳ thi chưa có câu hỏi", 400);

  const session = await Session.create(req.user.id, req.params.id, exam.duration);

  return success(
    res,
    {
      sessionId: session.id,
      exam: mapExamRow(exam),
      questions: questions.map((question) => mapQuestionRow(question, false)),
      startedAt: session.started_at,
      expiresAt: session.expires_at,
    },
    "Bắt đầu làm bài thành công",
    201
  );
});
