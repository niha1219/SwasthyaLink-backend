const mongoose = require("mongoose");

const firstAidSchema = new mongoose.Schema(
  {
    injury: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    aliases: [{ type: String, lowercase: true, trim: true }],
    severity: {
      type: String,
      enum: ["minor", "moderate", "emergency"],
      default: "minor",
    },
    steps: [
      {
        order: Number,
        instruction: String,
        duration: String, // e.g. "30 seconds"
      },
    ],
    warnings: [String],
    doNotDo: [String],
    callEmergencyIf: [String],
    imageUrl: String,
  },
  { timestamps: true }
);

firstAidSchema.index({ injury: 1, aliases: 1 });

module.exports = mongoose.model("FirstAid", firstAidSchema);
