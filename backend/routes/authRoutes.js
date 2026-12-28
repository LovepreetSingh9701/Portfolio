const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { login, forgotCode, resetCode, changeCode } = require("../controllers/authController");

router.post("/login", login);
router.post("/forgot-code", forgotCode);
router.post("/reset-code", resetCode);
router.put("/change-code", protect, changeCode);

module.exports = router;