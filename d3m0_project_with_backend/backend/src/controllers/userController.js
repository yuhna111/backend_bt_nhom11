import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { fail, success } from "../utils/response.js";
import { hashPassword } from "../utils/password.js";
import { mapUserRow } from "../utils/examFormatter.js";

export const getStudents = asyncHandler(async (req, res) => {
  const rows = await User.findAllStudents(req.query);
  return success(res, rows.map(mapUserRow), "Lấy danh sách sinh viên thành công");
});

export const createStudent = asyncHandler(async (req, res) => {
  const { name, studentId, studentCode, email, password, faculty, className, status } = req.body;

  if (!name || !email || !password) {
    return fail(res, "Vui lòng nhập đầy đủ họ tên, email và mật khẩu", 400);
  }

  const existed = await User.findByEmailOrStudentCode(email);
  if (existed) return fail(res, "Email đã được sử dụng", 409);

  const student = await User.create({
    name,
    studentCode: studentId || studentCode,
    email,
    passwordHash: hashPassword(password),
    faculty,
    className,
    status,
    role: "student",
  });

  return success(res, mapUserRow(student), "Tạo sinh viên thành công", 201);
});

export const updateStudent = asyncHandler(async (req, res) => {
  const existed = await User.findById(req.params.id);
  if (!existed || existed.role !== "student") return fail(res, "Không tìm thấy sinh viên", 404);

  const payload = { ...req.body };
  if (payload.password) {
    payload.passwordHash = hashPassword(payload.password);
    delete payload.password;
  }

  const student = await User.update(req.params.id, payload);
  return success(res, mapUserRow(student), "Cập nhật sinh viên thành công");
});

export const deleteStudent = asyncHandler(async (req, res) => {
  const existed = await User.findById(req.params.id);
  if (!existed || existed.role !== "student") return fail(res, "Không tìm thấy sinh viên", 404);

  await User.delete(req.params.id);
  return success(res, null, "Xóa sinh viên thành công");
});
