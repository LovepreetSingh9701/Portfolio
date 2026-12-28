const mongoose = require("mongoose");
const schemaOptions = require("../utils/schemaOptions");

const siteSettingsSchema = new mongoose.Schema(
  {
    pageTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    logoText: { type: String, default: "" },
    heroStatus: { type: String, default: "" },
    heroShortSummary: { type: String, default: "" },
    stats: {
      experienceValue: { type: String, default: "" },
      experienceLabel: { type: String, default: "" },
      projectsValue: { type: String, default: "" },
      projectsLabel: { type: String, default: "" },
      toolsValue: { type: String, default: "" },
      toolsLabel: { type: String, default: "" }
    },
    footerSummary: { type: String, default: "" },
    footerCopyright: { type: String, default: "" }
  },
  schemaOptions
);

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);