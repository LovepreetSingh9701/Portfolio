/**
 * server.js
 * Entry point. Connects to MongoDB, makes sure an AdminConfig document
 * exists, wires up middleware + routes, and starts listening.
 */
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const ensureAdminConfig = require("./utils/ensureAdminConfig");
const mountRoutes = require("./routes");
const { notFound, errorHandler } = require("./middlewares/errorMiddleware");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",") : "*",
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Every /api/* response is dynamic (comes straight from MongoDB), so it
// should never be cached by the browser or by a CDN/proxy in front of this
// server. Without this, a browser can silently reuse a stale response for
// an identical GET URL (e.g. GET /api/portfolio) after you've just added or
// edited something in the admin panel, making a freshly saved project or
// photo look like it "didn't save" until a hard refresh clears the cache.
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

// Note: uploaded files (project photos, resume) now go straight to
// Cloudinary (see utils/uploadToCloudinary.js) instead of local disk, so
// there's no /uploads static route to serve anymore — every stored file
// URL already points at Cloudinary's CDN.

mountRoutes(app);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

(async function start() {
  await connectDB();
  await ensureAdminConfig();
  app.listen(PORT, () => {
    console.log(`Portfolio backend running on http://localhost:${PORT}`);
  });
})();