/**
 * middlewares/authMiddleware.js
 * Protects write routes (create/update/delete). Reads a Bearer JWT from
 * the Authorization header, issued by POST /api/auth/login.
 */
const jwt = require("jsonwebtoken");

module.exports = function protect(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Not authorized — no token provided." });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized — invalid or expired token." });
  }
};