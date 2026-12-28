/**
 * utils/generateToken.js
 * Signs a short-lived JWT for the admin session. There's only one "user"
 * (the site owner), so the payload just marks the token as an admin token.
 */
const jwt = require("jsonwebtoken");

module.exports = function generateToken(payload = { admin: true }, expiresIn = "12h") {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};