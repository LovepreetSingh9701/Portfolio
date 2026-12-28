const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { submit, list } = require("../controllers/contactController");

router.post("/", submit);
router.get("/", protect, list);

module.exports = router;