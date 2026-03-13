const express = require("express");
const router = express.Router();
const multer = require("multer");
const { chat, detectInjury } = require("../controllers/chatbotController");
const { protect } = require("../middleware/authMiddleware");

// multer: store image in memory (no disk writes)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed."), false);
    }
    cb(null, true);
  },
});

router.post("/", protect, chat);
router.post("/injury-detection", protect, upload.single("image"), detectInjury);

module.exports = router;
