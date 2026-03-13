const mongoose = require("mongoose");

const healthDataSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    weight: { type: Number, min: 0, default: null },       // kg
    steps: { type: Number, min: 0, default: null },        // count
    calories: { type: Number, min: 0, default: null },     // kcal
    sleep: { type: Number, min: 0, max: 24, default: null }, // hours
    heartRate: { type: Number, min: 0, default: null },    // bpm
    bp: { type: String, default: null },                   // e.g. "120/80"
    glucose: { type: Number, min: 0, default: null },      // mg/dL
    date: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("HealthData", healthDataSchema);
