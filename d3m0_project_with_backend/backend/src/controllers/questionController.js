import Exam from "../models/Exam.js";
import Question from "../models/Question.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { fail, success } from "../utils/response.js";
import { mapQuestionRow } from "../utils/examFormatter.js";

export const getQuestionsByExam = asyncHandler(async (req, res) => {
  const exam = await Exam.findById(req.params.examId);
  if (!exam) return fail(res, "Không tìm thấy kỳ thi", 404);

  const includeAnswer = req.user?.role === "admin";
  const rows = await Question.findByExamId(req.params.examId);
  return success(res, rows.map((row) => mapQuestionRow(row, includeAnswer)), "Lấy câu hỏi thành công");
});

export const createQuestion = asyncHandler(async (req, res) => {
  const exam = await Exam.findById(req.params.examId);
  if (!exam) return fail(res, "Không tìm thấy kỳ thi", 404);

  const options = req.body.options || [req.body.optionA, req.body.optionB, req.body.optionC, req.body.optionD];
  if (!(req.body.text || req.body.content) || options.some((option) => !option)) {
    return fail(res, "Vui lòng nhập đầy đủ nội dung câu hỏi và 4 đáp án", 400);
  }

  const question = await Question.create(req.params.examId, req.body);
  return success(res, mapQuestionRow(question, true), "Thêm câu hỏi thành công", 201);
});

export const updateQuestion = asyncHandler(async (req, res) => {
  const existed = await Question.findById(req.params.id);
  if (!existed) return fail(res, "Không tìm thấy câu hỏi", 404);

  const question = await Question.update(req.params.id, req.body);
  return success(res, mapQuestionRow(question, true), "Cập nhật câu hỏi thành công");
});

export const deleteQuestion = asyncHandler(async (req, res) => {
  const existed = await Question.findById(req.params.id);
  if (!existed) return fail(res, "Không tìm thấy câu hỏi", 404);

  await Question.delete(req.params.id);
  return success(res, null, "Xóa câu hỏi thành công");
});
