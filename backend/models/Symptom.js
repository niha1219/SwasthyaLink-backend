const mongoose = require("mongoose");

const symptomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, lowercase: true, trim: true },
    aliases: [{ type: String, lowercase: true, trim: true }],
    possibleConditions: [
      {
        condition: { type: String, required: true },
        severity: {
          type: String,
          enum: ["mild", "moderate", "severe"],
          default: "mild",
        },
        description: String,
      },
    ],
    recommendedFirstAid: [String],
    homeRemedies: [String],
    seekHelpIf: [String],
  },
  { timestamps: true }
);

symptomSchema.index({ name: 1, aliases: 1 });

module.exports = mongoose.model("Symptom", symptomSchema);
