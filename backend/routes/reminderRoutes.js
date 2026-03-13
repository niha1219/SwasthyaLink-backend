const express = require("express");
const router = express.Router();
const {
  addReminder,
  getReminders,
  getRemindersByUser,
  updateReminder,
  deleteReminder,
  toggleReminder,
} = require("../controllers/reminderController");
const { protect } = require("../middleware/authMiddleware");

// All reminder routes are protected
router.use(protect);

router.post("/add", addReminder);
router.get("/", getReminders);
router.get("/:userId", getRemindersByUser);
router.put("/:id", updateReminder);
router.patch("/:id/toggle", toggleReminder);
router.delete("/:id", deleteReminder);

module.exports = router;
