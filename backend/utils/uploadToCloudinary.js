/**
 * utils/uploadToCloudinary.js
 * Streams an in-memory file buffer (from multer's memoryStorage — see
 * middlewares/uploadMiddleware.js) up to Cloudinary, and can clean up an
 * old asset when it's replaced or its owning record is deleted.
 *
 * Usage:
 *   const result = await uploadToCloudinary(req.file.buffer, {
 *     folder: "portfolio/projects",
 *     resource_type: "image"
 *   });
 *   // result.secure_url  -> permanent URL to store on the record
 *   // result.public_id   -> keep this too, it's needed to delete/replace later
 */
const { Readable } = require("stream");
const cloudinary = require("../config/cloudinary");

function uploadToCloudinary(buffer, options = {}) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(options, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
    Readable.from(buffer).pipe(uploadStream);
  });
}

async function deleteFromCloudinary(publicId, resourceType = "image") {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (err) {
    // Never let a failed cleanup block the actual request (upload/delete/etc).
    console.error("Cloudinary delete failed:", err.message);
  }
}

module.exports = { uploadToCloudinary, deleteFromCloudinary };