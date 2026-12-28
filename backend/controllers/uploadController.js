/**
 * controllers/uploadController.js
 * A general-purpose "upload me an image and give me back a URL" endpoint —
 * for anywhere a thumbnail/photo is needed that doesn't already have its
 * own dedicated upload route (projects and the resume have their own,
 * since they also need to update a specific record). Use this for things
 * like a profile avatar, a skill/category icon, an Open Graph image, etc.
 *
 * The caller is responsible for saving the returned url/publicId onto
 * whatever record it belongs to (e.g. PUT /api/profile with
 * { avatarUrl, avatarPublicId } in the body).
 */
const asyncHandler = require("../utils/asyncHandler");
const { uploadToCloudinary, deleteFromCloudinary } = require("../utils/uploadToCloudinary");

exports.uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded." });

  const folder = (req.body.folder && String(req.body.folder).trim()) || "portfolio/misc";
  // Keep uploads scoped under "portfolio/" no matter what folder is requested.
  const safeFolder = folder.startsWith("portfolio/") ? folder : `portfolio/${folder}`;

  const result = await uploadToCloudinary(req.file.buffer, {
    folder: safeFolder,
    resource_type: "image",
    transformation: [{ width: 1600, crop: "limit" }]
  });

  res.status(201).json({ url: result.secure_url, publicId: result.public_id });
});

// Lets the frontend clean up an image it uploaded via the endpoint above but
// then decided not to use (e.g. user picked a different photo before saving).
exports.deleteImage = asyncHandler(async (req, res) => {
  const { publicId } = req.body;
  if (!publicId) return res.status(400).json({ message: "publicId is required." });
  await deleteFromCloudinary(publicId, "image");
  res.json({ message: "Deleted." });
});