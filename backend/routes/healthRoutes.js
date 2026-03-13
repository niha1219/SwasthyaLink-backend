const express = require("express");
const router = express.Router();
const {
  logHealthData,
  getHealthHistory,
  getLatestHealthData,
  updateHealthData,
  deleteHealthData,
  getHealthSummary,
} = require("../controllers/healthController");
const { protect } = require("../middleware/authMiddleware");

// All health routes are protected
router.use(protect);

router.post("/log", logHealthData);
router.get("/history", getHealthHistory);
router.get("/latest", getLatestHealthData);
router.get("/summary", getHealthSummary);
router.put("/:id", updateHealthData);
router.delete("/:id", deleteHealthData);

module.exports = router;
