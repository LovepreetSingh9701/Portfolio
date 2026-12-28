/**
 * controllers/portfolioController.js
 * A single read-only endpoint that assembles every collection into the
 * exact shape portfolio/js/data.js already uses. Once you're ready, point
 * the frontend at this instead of the static data.js file:
 *
 *   fetch('/api/portfolio').then(r => r.json()).then(data => {
 *     window.SITE_DATA = data;
 *     // then call the render*() functions in js/main.js
 *   });
 */
const asyncHandler = require("../utils/asyncHandler");
const SiteSettings = require("../models/SiteSettings");
const Profile = require("../models/Profile");
const Social = require("../models/Social");
const Education = require("../models/Education");
const Experience = require("../models/Experience");
const SkillCategory = require("../models/SkillCategory");
const Project = require("../models/Project");

exports.getPortfolio = asyncHandler(async (req, res) => {
  const [site, profile, socials, education, experience, skillCategories, projects] = await Promise.all([
    SiteSettings.findOne(),
    Profile.findOne(),
    Social.find(),
    Education.find().sort({ order: 1 }),
    Experience.find().sort({ order: 1 }),
    SkillCategory.find(),
    Project.find().sort({ order: 1 })
  ]);

  res.json({ site, profile, socials, education, experience, skillCategories, projects });
});
