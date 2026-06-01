import Result from "../models/Result.js";
import Session from "../models/Session.js";
import Question from "../models/Question.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { fail, success } from "../utils/response.js";

function mapResult(row) {
  return {
    id: row.id,
    sessionId: row.session_id,
    studentId: row.user_id,
    examId: row.exam_id,
    examName: row.exam_name,
    subject: row.subject,
    studentName: row.student_name,
    studentCode: row.student_code,
    email: row.email,
    score: Number(row.score),
    correctAnswers: Number(row.correct_answers),
    totalQuestions: Number(row.total_questions),
    completionTime: Number(row.completion_time),
    submittedAt: row.submitted_at,
    status: row.status,
  };
}

function mapAnswer(row) {
  return {
    id: row.id,
    questionId: row.question_id,
    text: row.content,
    options: [row.option_a, row.option_b, row.option_c, row.option_d],
    selectedAnswer: row.selected_answer === null ? null : Number(row.selected_answer),
    correctAnswer: Number(row.correct_answer),
    isCorrect: Boolean(row.is_correct),
    explanation: row.explanation,
  };
}

export const submitExam = asyncHandler(async (req, res) => {
  const { sessionId, answers, completionTime } = req.body;

  if (!sessionId || !Array.isArray(answers)) {
    return fail(res, "Dữ liệu nộp bài không hợp lệ", 400);
  }

  const session = await Session.findById(sessionId);
  if (!session) return fail(res, "Không tìm thấy phiên làm bài", 404);
  if (session.user_id !== req.user.id && req.user.role !== "admin") {
    return fail(res, "Bạn không có quyền nộp phiên làm bài này", 403);
  }
  if (session.status !== "in_progress") return fail(res, "Phiên làm bài đã được nộp hoặc đã hết hạn", 400);

  const questions = await Question.findByExamId(session.exam_id);
  const now = new Date();
  const expiresAt = new Date(session.expires_at);
  const status = now > expiresAt ? "timeout" : "completed";

  const result = await Result.createWithAnswers({
    session,
    questions,
    answers,
    completionTime,
    status,
  });

  const detailAnswers = await Result.findAnswers(result.id);
  return success(
    res,
    { ...mapResult(result), answers: detailAnswers.map(mapAnswer) },
    "Nộp bài và chấm điểm thành công",
    201
  );
});

export const getMyResults = asyncHandler(async (req, res) => {
  const rows = await Result.findByUser(req.user.id);
  return success(res, rows.map(mapResult), "Lấy lịch sử kết quả thành công");
});

export const getAllResults = asyncHandler(async (req, res) => {
  const rows = await Result.findAll(req.query);
  return success(res, rows.map(mapResult), "Lấy danh sách kết quả thành công");
});

export const getResultsByUser = asyncHandler(async (req, res) => {
  const rows = await Result.findAll({ userId: req.params.userId });
  return success(res, rows.map(mapResult), "Lấy kết quả theo sinh viên thành công");
});

export const getResultById = asyncHandler(async (req, res) => {
  const result = await Result.findById(req.params.id);
  if (!result) return fail(res, "Không tìm thấy kết quả", 404);

  if (req.user.role !== "admin" && result.user_id !== req.user.id) {
    return fail(res, "Bạn không có quyền xem kết quả này", 403);
  }

  const answers = await Result.findAnswers(req.params.id);
  return success(res, { ...mapResult(result), answers: answers.map(mapAnswer) }, "Lấy chi tiết kết quả thành công");
});
