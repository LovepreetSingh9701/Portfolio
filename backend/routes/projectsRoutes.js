const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { uploadImage } = require("../middlewares/uploadMiddleware");
const {
  list,
  getOne,
  create,
  update,
  remove,
  uploadImage: uploadImageCtrl
} = require("../controllers/projectsController");

router.get("/", list);
router.get("/:id", getOne);
router.post("/", protect, create);
router.put("/:id", protect, update);
router.delete("/:id", protect, remove);
router.put("/:id/image", protect, uploadImage.single("image"), uploadImageCtrl);

module.exports = router;