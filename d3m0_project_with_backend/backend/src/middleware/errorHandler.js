export function notFound(req, res, next) {
  const error = new Error(`Không tìm thấy API: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

export function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message: error.message || "Lỗi máy chủ",
    stack: process.env.NODE_ENV === "production" ? undefined : error.stack,
  });
}
