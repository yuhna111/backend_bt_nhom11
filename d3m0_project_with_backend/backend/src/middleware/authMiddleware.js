import jwt from "jsonwebtoken";
import { fail } from "../utils/response.js";
import User from "../models/User.js";

export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) return fail(res, "Bạn cần đăng nhập để thực hiện thao tác này", 401);

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev_secret");
    const user = await User.findById(decoded.id);

    if (!user) return fail(res, "Tài khoản không tồn tại hoặc đã bị xoá", 401);
    if (user.status !== "active") return fail(res, "Tài khoản đang bị khóa", 403);

    req.user = user;
    next();
  } catch (error) {
    return fail(res, "Phiên đăng nhập không hợp lệ hoặc đã hết hạn", 401);
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return fail(res, "Chỉ quản trị viên mới có quyền thực hiện thao tác này", 403);
  }
  next();
}
