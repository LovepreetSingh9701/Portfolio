/**
 * routes/index.js
 * Mounts every route group under /api/*. Keeps server.js short.
 */
module.exports = function mountRoutes(app) {
  app.get("/api/health", (req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", require("./authRoutes"));
  app.use("/api/portfolio", require("./portfolioRoutes"));
  app.use("/api/profile", require("./profileRoutes"));
  app.use("/api/site", require("./siteRoutes"));
  app.use("/api/education", require("./educationRoutes"));
  app.use("/api/experience", require("./experienceRoutes"));
  app.use("/api/skills", require("./skillsRoutes"));
  app.use("/api/projects", require("./projectsRoutes"));
  app.use("/api/socials", require("./socialsRoutes"));
  app.use("/api/contact", require("./contactRoutes"));
  app.use("/api/uploads", require("./uploadRoutes"));
};