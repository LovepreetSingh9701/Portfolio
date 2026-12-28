/**
 * models/AdminConfig.js
 * Singleton document (there is only ever one) holding the hashed admin
 * access code, the reserved recovery email, and the current password-reset
 * token (if a "forgot code" request is in progress).
 */
const mongoose = require("mongoose");

const adminConfigSchema = new mongoose.Schema(
  {
    codeHash: { type: String, required: true },
    email: {
      type: String,
      required: true,
      default: "lovepreetsingh9701@gmail.com",
      lowercase: true,
      trim: true
    },
    resetTokenHash: { type: String, default: null },
    resetTokenExpiry: { type: Date, default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AdminConfig", adminConfigSchema);