/**
 * middlewares/uploadMiddleware.js
 * Multer parses the incoming file straight into memory (req.file.buffer) —
 * it no longer writes anything to local disk. Controllers hand that buffer
 * to utils/uploadToCloudinary.js, which pushes it to Cloudinary and returns
 * a permanent URL.
 *
 * This also means uploads survive restarts/redeploys on hosts with an
 * ephemeral filesystem (Render, Railway, Heroku, etc.) — local disk storage
 * would otherwise silently lose every uploaded file on the next deploy.
 */
const multer = require("multer");

const storage = multer.memoryStorage();

function imageFilter(req, file, cb) {
  if (/^image\//.test(file.mimetype)) cb(null, true);
  else cb(new Error("Only image files are allowed."));
}

function pdfFilter(req, file, cb) {
  if (file.mimetype === "application/pdf") cb(null, true);
  else cb(new Error("Only PDF files are allowed."));
}

const uploadImage = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

const uploadResume = multer({
  storage,
  fileFilter: pdfFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

module.exports = { uploadImage, uploadResume };