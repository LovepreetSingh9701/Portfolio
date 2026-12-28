/**
 * utils/crudFactory.js
 * Builds list/create/update/remove handlers for a Mongoose model. Used by
 * every resource that's just "a list of things with an order" — education,
 * experience, skill categories, projects, socials — so those controllers
 * stay a couple of lines each instead of repeating the same CRUD code.
 */
const asyncHandler = require("./asyncHandler");

module.exports = function crudFactory(Model) {
  return {
    list: asyncHandler(async (req, res) => {
      const docs = await Model.find().sort({ order: 1, createdAt: 1 });
      res.json(docs);
    }),

    getOne: asyncHandler(async (req, res) => {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ message: "Not found." });
      res.json(doc);
    }),

    create: asyncHandler(async (req, res) => {
      const doc = await Model.create(req.body);
      res.status(201).json(doc);
    }),

    update: asyncHandler(async (req, res) => {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
      });
      if (!doc) return res.status(404).json({ message: "Not found." });
      res.json(doc);
    }),

    remove: asyncHandler(async (req, res) => {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ message: "Not found." });
      res.json({ message: "Deleted." });
    })
  };
};