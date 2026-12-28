/**
 * middlewares/errorMiddleware.js
 * notFound: catches requests to routes that don't exist.
 * errorHandler: catches anything passed to next(err) anywhere in the app
 * (including from asyncHandler-wrapped controllers) and returns clean JSON
 * instead of Express's default HTML error page.
 */

function notFound(req, res, next) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(status).json({
    message: err.message || "Something went wrong on the server.",
    ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {})
  });
}

module.exports = { notFound, errorHandler };