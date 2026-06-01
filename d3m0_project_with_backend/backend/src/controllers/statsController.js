import Stats from "../models/Stats.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { success } from "../utils/response.js";

export const getOverview = asyncHandler(async (req, res) => {
  const overview = await Stats.overview();
  return success(res, overview, "Lấy thống kê tổng quan thành công");
});

export const getMonthlyStats = asyncHandler(async (req, res) => {
  const monthly = await Stats.monthly();
  return success(res, monthly, "Lấy thống kê theo tháng thành công");
});
