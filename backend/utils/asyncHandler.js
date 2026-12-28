/**
 * utils/asyncHandler.js
 * Wraps an async route handler so a rejected promise / thrown error is
 * forwarded to next(err) instead of crashing the process or hanging the
 * request. Use it around every controller function.
 */
module.exports = function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};


