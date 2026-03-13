const Symptom = require("../models/Symptom");
const { getAIResponse } = require("../utils/aiService");

// POST /api/symptoms/check  (protected)
exports.checkSymptoms = async (req, res, next) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({ success: false, message: "Please provide an array of symptoms." });
    }

    const normalizedSymptoms = symptoms.map((s) => s.toLowerCase().trim());

    // Search database for matching symptoms
    const dbResults = await Symptom.find({
      $or: [
        { name: { $in: normalizedSymptoms } },
        { aliases: { $in: normalizedSymptoms } },
      ],
    });

    // If database has good matches, return them
    if (dbResults.length > 0) {
      const possibleConditions = [
        ...new Set(dbResults.flatMap((s) => s.possibleConditions.map((c) => c.condition))),
      ];
      const recommendedFirstAid = [
        ...new Set(dbResults.flatMap((s) => s.recommendedFirstAid)),
      ];
      const homeRemedies = [
        ...new Set(dbResults.flatMap((s) => s.homeRemedies)),
      ];

      return res.status(200).json({
        success: true,
        source: "database",
        symptoms: normalizedSymptoms,
        possibleConditions,
        recommendedFirstAid,
        homeRemedies,
        disclaimer:
          "This information is for guidance only. Please consult a qualified healthcare professional for medical advice.",
      });
    }

    // Fallback: use AI to analyse symptoms
    const prompt = `As a medical information assistant, analyze these symptoms: ${normalizedSymptoms.join(", ")}.
Respond in valid JSON only with this structure:
{
  "possibleConditions": ["condition1", "condition2"],
  "recommendedFirstAid": ["step1", "step2"],
  "homeRemedies": ["remedy1", "remedy2"],
  "seekMedicalAttentionIf": ["situation1"]
}`;

    const aiText = await getAIResponse(prompt);

    let aiResult;
    try {
      // Strip markdown fences if present
      const cleaned = aiText.replace(/```json|```/g, "").trim();
      aiResult = JSON.parse(cleaned);
    } catch {
      aiResult = { rawResponse: aiText };
    }

    res.status(200).json({
      success: true,
      source: "ai",
      symptoms: normalizedSymptoms,
      ...aiResult,
      disclaimer:
        "AI-generated information. Always consult a qualified healthcare professional.",
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/symptoms  (admin: add symptom to DB)
exports.addSymptom = async (req, res, next) => {
  try {
    const symptom = await Symptom.create(req.body);
    res.status(201).json({ success: true, data: symptom });
  } catch (error) {
    next(error);
  }
};

// GET /api/symptoms  (list all)
exports.getAllSymptoms = async (req, res, next) => {
  try {
    const symptoms = await Symptom.find().select("name aliases").sort("name");
    res.status(200).json({ success: true, count: symptoms.length, data: symptoms });
  } catch (error) {
    next(error);
  }
};
