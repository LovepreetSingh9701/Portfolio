const mongoose = require("mongoose");
const schemaOptions = require("../utils/schemaOptions");

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, default: "" },
    company: { type: String, default: "" },
    duration: { type: String, default: "" },
    location: { type: String, default: "" },
    description: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    order: { type: Number, default: 0 }
  },
  schemaOptions
);

module.exports = mongoose.model("Experience", experienceSchema);