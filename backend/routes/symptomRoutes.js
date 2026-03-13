const express = require("express");
const router = express.Router();
const {
  checkSymptoms,
  addSymptom,
  getAllSymptoms,
} = require("../controllers/symptomController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getAllSymptoms);          // Public: list symptom names
router.post("/check", protect, checkSymptoms); // Protected: check symptoms
router.post("/", protect, addSymptom);   // Protected (admin): seed DB

module.exports = router;
