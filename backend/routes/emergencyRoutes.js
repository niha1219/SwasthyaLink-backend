const express = require("express");
const router = express.Router();
const {
  getNearbyHospitals,
  getNearbyPolice,
  getNearbyAmbulance,
  getNearbyPharmacy,
} = require("../controllers/emergencyController");
const { protect } = require("../middleware/authMiddleware");

// All emergency routes are protected
router.use(protect);

// ?lat=xx.xx&lng=yy.yy&radius=5000
router.get("/hospitals", getNearbyHospitals);
router.get("/police", getNearbyPolice);
router.get("/ambulance", getNearbyAmbulance);
router.get("/pharmacy", getNearbyPharmacy);

module.exports = router;
