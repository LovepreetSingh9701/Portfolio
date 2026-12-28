const asyncHandler = require("../utils/asyncHandler");
const Profile = require("../models/Profile");
const { uploadToCloudinary, deleteFromCloudinary } = require("../utils/uploadToCloudinary");

exports.getProfile = asyncHandler(async (req, res) => {
  let doc = await Profile.findOne();
  if (!doc) doc = await Profile.create({});
  res.json(doc);
});

exports.updateProfile = asyncHandler(async (req, res) => {
  let doc = await Profile.findOne();
  if (!doc) doc = new Profile();
  Object.assign(doc, req.body);
  await doc.save();
  res.json(doc);
});

exports.uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded." });

  let doc = await Profile.findOne();
  if (!doc) doc = new Profile();

  const result = await uploadToCloudinary(req.file.buffer, {
    folder: "portfolio/resume",
    resource_type: "raw", // PDFs aren't images — Cloudinary handles them as "raw" assets
    public_id: "resume",
    overwrite: true,
    format: "pdf"
  });

  // Clean up only if the public_id somehow changed (overwrite:true normally
  // reuses the same one, so this is just a safety net).
  if (doc.resumeFilePublicId && doc.resumeFilePublicId !== result.public_id) {
    await deleteFromCloudinary(doc.resumeFilePublicId, "raw");
  }

  doc.resumeFile = result.secure_url;
  doc.resumeFilePublicId = result.public_id;
  doc.resumeFileName = req.file.originalname;
  await doc.save();

  res.json(doc);
});