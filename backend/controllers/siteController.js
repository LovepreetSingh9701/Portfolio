const asyncHandler = require("../utils/asyncHandler");
const SiteSettings = require("../models/SiteSettings");

exports.getSite = asyncHandler(async (req, res) => {
  let doc = await SiteSettings.findOne();
  if (!doc) doc = await SiteSettings.create({});
  res.json(doc);
});

exports.updateSite = asyncHandler(async (req, res) => {
  let doc = await SiteSettings.findOne();
  if (!doc) doc = new SiteSettings();
  Object.assign(doc, req.body);
  await doc.save();
  res.json(doc);
});