const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { list, getOne, create, update, remove } = require("../controllers/experienceController");

router.get("/", list);
router.get("/:id", getOne);
router.post("/", protect, create);
router.put("/:id", protect, update);
router.delete("/:id", protect, remove);

module.exports = router;