const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { uploadImage } = require("../middlewares/uploadMiddleware");
const { uploadImage: uploadImageCtrl, deleteImage } = require("../controllers/uploadController");

router.post("/image", protect, uploadImage.single("file"), uploadImageCtrl);
router.delete("/image", protect, deleteImage);

module.exports = router;