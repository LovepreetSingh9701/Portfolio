const mongoose = require("mongoose");
const schemaOptions = require("../utils/schemaOptions");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    category: { type: String, default: "" },
    featured: { type: Boolean, default: false },
    image: { type: String, default: "" }, // Cloudinary secure_url after upload
    imagePublicId: { type: String, default: "" }, // Cloudinary public_id, needed to replace/delete the asset
    description: { type: String, default: "" },
    tech: { type: [String], default: [] },
    liveUrl: { type: String, default: "#" },
    repo: {
      label: { type: String, default: "GitHub Repository" },
      url: { type: String, default: "" }
    },
    order: { type: Number, default: 0 }
  },
  schemaOptions
);

module.exports = mongoose.model("Project", projectSchema);