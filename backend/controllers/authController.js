/**
 * controllers/authController.js
 * Everything about getting into (and recovering access to) the admin panel.
 *
 *   POST /api/auth/login        { code }                -> { token }
 *   POST /api/auth/forgot-code  { email }                -> emails a reset link
 *   POST /api/auth/reset-code   { token, newCode }        -> sets a new code
 *   PUT  /api/auth/change-code  { currentCode, newCode }  -> (protected)
 */
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const asyncHandler = require("../utils/asyncHandler");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");
const AdminConfig = require("../models/AdminConfig");

const RESET_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes

/* --------------------------------------------------------------------- */
exports.login = asyncHandler(async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ message: "Access code is required." });

  const config = await AdminConfig.findOne();
  if (!config) return res.status(500).json({ message: "Admin is not configured yet." });

  const matches = await bcrypt.compare(code, config.codeHash);
  if (!matches) return res.status(401).json({ message: "Incorrect access code." });

  const token = generateToken({ admin: true });
  res.json({ token });
});

/* --------------------------------------------------------------------- */
exports.forgotCode = asyncHandler(async (req, res) => {
  const { email } = req.body;

  // Always return the same generic response, whether or not the email
  // actually matched — this avoids confirming/denying the recovery email
  // to whoever is asking.
  const genericResponse = { message: "If that email is registered, a reset link has been sent." };

  const config = await AdminConfig.findOne();
  if (!config || !email || email.toLowerCase().trim() !== config.email.toLowerCase()) {
    return res.json(genericResponse);
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  config.resetTokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  config.resetTokenExpiry = new Date(Date.now() + RESET_TOKEN_TTL_MS);
  await config.save();

  // Where the emailed link should point. ADMIN_RESET_URL wins if set - use it
  // when your static server serves the site from a subfolder (e.g. VS Code
  // Live Server rooted above the portfolio folder), since the path won't
  // simply be CLIENT_URL + /admin/reset-code.html in that case.
  const resetBase =
    process.env.ADMIN_RESET_URL ||
    `${process.env.CLIENT_URL || "http://127.0.0.1:5500"}/Portfolio/frontend/admin/reset-code.html`;
  const resetLink = `${resetBase}?token=${rawToken}`;

  console.log(`[forgot-code] Reset link generated: ${resetLink}`);

  try {
    await sendEmail({
      to: config.email,
      subject: "Reset your Portfolio Admin access code",
      html: `
        <p>Someone requested a reset of the access code for your portfolio admin panel.</p>
        <p><a href="${resetLink}">Click here to set a new access code</a>. This link expires in 15 minutes.</p>
        <p>If you didn't request this, you can safely ignore this email — your current code still works.</p>
      `
    });
  } catch (err) {
    // The reset token was already saved, but the email never arrived - clear it
    // so a half-finished attempt doesn't leave a live token lying around.
    config.resetTokenHash = null;
    config.resetTokenExpiry = null;
    await config.save();

    res.status(502);
    throw err; // sendEmail attaches the real Brevo reason to the message
  }

  res.json(genericResponse);
});

/* --------------------------------------------------------------------- */
exports.resetCode = asyncHandler(async (req, res) => {
  const { token, newCode } = req.body;
  if (!token || !newCode || newCode.length < 4) {
    return res.status(400).json({ message: "A reset token and a new code (at least 4 characters) are required." });
  }

  const config = await AdminConfig.findOne();
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  const isValid =
    config &&
    config.resetTokenHash === tokenHash &&
    config.resetTokenExpiry &&
    config.resetTokenExpiry.getTime() > Date.now();

  if (!isValid) {
    return res.status(400).json({ message: "This reset link is invalid or has expired. Request a new one." });
  }

  config.codeHash = await bcrypt.hash(newCode, 10);
  config.resetTokenHash = null;
  config.resetTokenExpiry = null;
  await config.save();

  res.json({ message: "Access code updated. You can log in with your new code now." });
});

/* --------------------------------------------------------------------- */
exports.changeCode = asyncHandler(async (req, res) => {
  const { currentCode, newCode } = req.body;
  if (!currentCode || !newCode || newCode.length < 4) {
    return res.status(400).json({ message: "Current code and a new code (at least 4 characters) are required." });
  }

  const config = await AdminConfig.findOne();
  const matches = await bcrypt.compare(currentCode, config.codeHash);
  if (!matches) return res.status(401).json({ message: "Current code is incorrect." });

  config.codeHash = await bcrypt.hash(newCode, 10);
  await config.save();

  res.json({ message: "Access code changed successfully." });
});