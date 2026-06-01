import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { fail, success } from "../utils/response.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { mapUserRow } from "../utils/examFormatter.js";

function signToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || "dev_secret",
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

function sendAuthResponse(res, user, message) {
  const token = signToken(user);
  return success(res, { token, user: mapUserRow(user) }, message);
}

export const register = asyncHandler(async (req, res) => {
  const { name, studentId, studentCode, email, password, faculty, className } = req.body;

  if (!name || !email || !password) {
    return fail(res, "Vui lòng nhập đầy đủ họ tên, email và mật khẩu", 400);
  }

  const existed = await User.findByEmailOrStudentCode(email);
  if (existed) return fail(res, "Email đã được sử dụng", 409);

  const user = await User.create({
    name,
    studentCode: studentId || studentCode,
    email,
    passwordHash: hashPassword(password),
    faculty,
    className,
    role: "student",
  });

  return sendAuthResponse(res, user, "Đăng ký thành công");
});

export const login = asyncHandler(async (req, res) => {
  const { identifier, email, studentId, password } = req.body;
  const loginId = identifier || email || studentId;

  if (!loginId || !password) return fail(res, "Vui lòng nhập tài khoản và mật khẩu", 400);

  const user = await User.findByEmailOrStudentCode(loginId);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return fail(res, "Sai tài khoản hoặc mật khẩu", 401);
  }

  return sendAuthResponse(res, user, "Đăng nhập thành công");
});

export const adminLogin = asyncHandler(async (req, res) => {
  const { identifier, email, username, password } = req.body;
  const loginId = identifier || email || username;

  if (!loginId || !password) return fail(res, "Vui lòng nhập tài khoản quản trị", 400);

  const user = await User.findByEmailOrStudentCode(loginId);
  if (!user || user.role !== "admin" || !verifyPassword(password, user.password_hash)) {
    return fail(res, "Sai tài khoản hoặc mật khẩu quản trị", 401);
  }

  return sendAuthResponse(res, user, "Đăng nhập quản trị thành công");
});

export const me = asyncHandler(async (req, res) => {
  return success(res, mapUserRow(req.user), "Lấy thông tin tài khoản thành công");
});
