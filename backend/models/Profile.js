const mongoose = require("mongoose");
const schemaOptions = require("../utils/schemaOptions");

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    initials: { type: String, default: "" },
    designation: { type: String, default: "" },
    taglineRoles: { type: [String], default: [] },
    dob: { type: String, default: "" }, // stored as "YYYY-MM-DD"
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    experienceLabel: { type: String, default: "" }, // e.g. "1 Year 1 Month" — single source of truth for
    // every "experience" display on the site (hero stat, hero code widget, and any {experience} token
    // used inside heroShortSummary / summary below). Change it here and it updates everywhere.
    summary: { type: String, default: "" },
    stack: { type: [String], default: [] }, // shown in the hero "developer.js" code widget
    interests: { type: [String], default: [] }, // shown in the hero "developer.js" code widget
    hiringReady: { type: Boolean, default: true }, // powers isHiringReady in the hero code widget
    resumeFile: { type: String, default: "" }, // Cloudinary secure_url after upload
    resumeFilePublicId: { type: String, default: "" }, // Cloudinary public_id, needed to replace/delete the asset
    resumeFileName: { type: String, default: "" }
  },
  schemaOptions
);

module.exports = mongoose.model("Profile", profileSchema);