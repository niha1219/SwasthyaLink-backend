const Remedy = require("../models/Remedy");
const FirstAid = require("../models/FirstAid");
const { getAIResponse } = require("../utils/aiService");

// POST /api/remedies/find  (protected)
exports.findRemedies = async (req, res, next) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ success: false, message: "Please provide an array of ingredients." });
    }

    const normalizedIngredients = ingredients.map((i) => i.toLowerCase().trim());

    // Find remedies that include any of the given ingredients
    const remedies = await Remedy.find({
      ingredients: { $in: normalizedIngredients },
    }).sort({ isEvidenceBased: -1 });

    if (remedies.length > 0) {
      return res.status(200).json({
        success: true,
        source: "database",
        count: remedies.length,
        data: remedies,
      });
    }

    // Fallback: AI
    const prompt = `Suggest home remedies using these ingredients: ${normalizedIngredients.join(", ")}.
Respond in valid JSON only:
{
  "remedies": [
    {
      "name": "Remedy name",
      "ingredients": ["ingredient1"],
      "instructions": "Step-by-step instructions",
      "targetConditions": ["condition"],
      "warnings": ["warning if any"]
    }
  ]
}`;

    const aiText = await getAIResponse(prompt);

    let aiResult;
    try {
      const cleaned = aiText.replace(/```json|```/g, "").trim();
      aiResult = JSON.parse(cleaned);
    } catch {
      aiResult = { rawResponse: aiText };
    }

    res.status(200).json({
      success: true,
      source: "ai",
      ...aiResult,
      disclaimer: "Home remedies are supplementary. Consult a healthcare professional for medical conditions.",
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/firstaid/:injury
exports.getFirstAid = async (req, res, next) => {
  try {
    const injury = req.params.injury.toLowerCase().trim();

    const guide = await FirstAid.findOne({
      $or: [{ injury }, { aliases: injury }],
    });

    if (guide) {
      return res.status(200).json({ success: true, source: "database", data: guide });
    }

    // Fallback: AI
    const prompt = `Provide first aid instructions for: ${injury}.
Respond in valid JSON only:
{
  "injury": "${injury}",
  "severity": "minor|moderate|emergency",
  "steps": [{"order": 1, "instruction": "...", "duration": "..."}],
  "warnings": ["..."],
  "doNotDo": ["..."],
  "callEmergencyIf": ["..."]
}`;

    const aiText = await getAIResponse(prompt);

    let aiResult;
    try {
      const cleaned = aiText.replace(/```json|```/g, "").trim();
      aiResult = JSON.parse(cleaned);
    } catch {
      aiResult = { rawResponse: aiText };
    }

    res.status(200).json({
      success: true,
      source: "ai",
      data: aiResult,
      disclaimer: "AI-generated first aid. Call emergency services for serious injuries.",
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/remedies  (admin: add remedy to DB)
exports.addRemedy = async (req, res, next) => {
  try {
    const remedy = await Remedy.create(req.body);
    res.status(201).json({ success: true, data: remedy });
  } catch (error) {
    next(error);
  }
};

// POST /api/firstaid  (admin: add first aid guide to DB)
exports.addFirstAid = async (req, res, next) => {
  try {
    const guide = await FirstAid.create(req.body);
    res.status(201).json({ success: true, data: guide });
  } catch (error) {
    next(error);
  }
};
