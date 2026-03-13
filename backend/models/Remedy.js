const mongoose = require("mongoose");

const remedySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    ingredients: [{ type: String, lowercase: true, trim: true }],
    targetConditions: [String],
    instructions: { type: String, required: true },
    preparationTime: String,    // e.g. "10 minutes"
    warnings: [String],
    isEvidenceBased: { type: Boolean, default: false },
  },
  { timestamps: true }
);

remedySchema.index({ ingredients: 1 });

module.exports = mongoose.model("Remedy", remedySchema);
