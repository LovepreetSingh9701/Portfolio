const asyncHandler = require("../utils/asyncHandler");
const crudFactory = require("../utils/crudFactory");
const Project = require("../models/Project");
const { uploadToCloudinary, deleteFromCloudinary } = require("../utils/uploadToCloudinary");

const base = crudFactory(Project);

exports.list = base.list;
exports.getOne = base.getOne;
exports.create = base.create;
exports.update = base.update;

// Overrides the factory's remove — a project's Cloudinary photo needs to be
// cleaned up too, or it just sits there taking up storage forever.
exports.remove = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Not found." });

  if (project.imagePublicId) {
    await deleteFromCloudinary(project.imagePublicId, "image");
  }
  await project.deleteOne();
  res.json({ message: "Deleted." });
});

exports.uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded." });

  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found." });

  const result = await uploadToCloudinary(req.file.buffer, {
    folder: "portfolio/projects",
    resource_type: "image",
    transformation: [{ width: 1200, crop: "limit" }] // caps stored size, keeps quality
  });

  // Replacing a photo — remove the old one so it doesn't linger unused.
  if (project.imagePublicId) {
    await deleteFromCloudinary(project.imagePublicId, "image");
  }

  project.image = result.secure_url;
  project.imagePublicId = result.public_id;
  await project.save();

  res.json(project);
});