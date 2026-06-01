export function success(res, data = null, message = "Success", statusCode = 200) {
  return res.status(statusCode).json({ success: true, message, data });
}

export function fail(res, message = "Bad request", statusCode = 400, errors = null) {
  return res.status(statusCode).json({ success: false, message, errors });
}
