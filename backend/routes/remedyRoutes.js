const express = require("express");
const router = express.Router();
const {
  findRemedies,
  getFirstAid,
  addRemedy,
  addFirstAid,
} = require("../controllers/remedyController");
const { protect } = require("../middleware/authMiddleware");

// Remedy routes
router.post("/find", protect, findRemedies);
router.post("/", protect, addRemedy);        // admin: seed

// First aid routes
router.get("/firstaid/:injury", getFirstAid); // Public
router.post("/firstaid", protect, addFirstAid); // admin: seed

module.exports = router;
