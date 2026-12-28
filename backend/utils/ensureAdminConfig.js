/**
 * utils/ensureAdminConfig.js
 * Runs once at server startup. If no AdminConfig document exists yet,
 * creates one using DEFAULT_ADMIN_CODE / ADMIN_EMAIL from .env — this is
 * how the very first access code ("admin123" unless you change the env
 * var) gets into the database.
 */
const bcrypt = require("bcryptjs");
const AdminConfig = require("../models/AdminConfig");

module.exports = async function ensureAdminConfig() {
  const existing = await AdminConfig.findOne();
  if (existing) return existing;

  const defaultCode = process.env.DEFAULT_ADMIN_CODE || "admin123";
  const email = process.env.ADMIN_EMAIL || "lovepreetsingh9701@gmail.com";
  const codeHash = await bcrypt.hash(defaultCode, 10);

  const created = await AdminConfig.create({ codeHash, email });
  console.log(`AdminConfig initialized. Recovery email: ${email}`);
  return created;
};