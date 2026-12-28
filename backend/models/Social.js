const mongoose = require("mongoose");
const schemaOptions = require("../utils/schemaOptions");

const socialSchema = new mongoose.Schema(
  {
    label: { type: String, default: "" },
    icon: { type: String, default: "external" }, // github | linkedin | twitter | instagram | leetcode | external
    url: { type: String, default: "" },
    handle: { type: String, default: "" }
  },
  schemaOptions
);

module.exports = mongoose.model("Social", socialSchema);