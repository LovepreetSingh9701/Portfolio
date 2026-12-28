const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { uploadResume } = require("../middlewares/uploadMiddleware");
const { getProfile, updateProfile, uploadResume: uploadResumeCtrl } = require("../controllers/profileController");

router.get("/", getProfile);
router.put("/", protect, updateProfile);
router.put("/resume", protect, uploadResume.single("resume"), uploadResumeCtrl);

module.exports = router;