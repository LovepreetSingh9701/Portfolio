const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { getSite, updateSite } = require("../controllers/siteController");

router.get("/", getSite);
router.put("/", protect, updateSite);

module.exports = router;