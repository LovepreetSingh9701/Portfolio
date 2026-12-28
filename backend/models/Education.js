const mongoose = require("mongoose");
const schemaOptions = require("../utils/schemaOptions");

const educationSchema = new mongoose.Schema(
  {
    level: { type: String, default: "" },
    degree: { type: String, default: "" },
    institution: { type: String, default: "" },
    board: { type: String, default: "" },
    duration: { type: String, default: "" },
    score: { type: String, default: "" },
    order: { type: Number, default: 0 }
  },
  schemaOptions
);

module.exports = mongoose.model("Education", educationSchema);