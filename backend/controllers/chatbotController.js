const { getAIResponse } = require("../utils/aiService");
const { analyzeInjuryImage } = require("../utils/aiService");

const SYSTEM_CONTEXT = `You are a helpful healthcare assistant. You provide:
- General health information and wellness tips
- Guidance on symptoms (always recommend consulting a doctor for serious concerns)
- Home remedy suggestions for minor ailments
- First aid advice
- Healthy lifestyle recommendations

Important rules:
- Always remind users to consult a qualified healthcare professional for medical decisions
- Do not diagnose conditions definitively
- In emergencies, always direct users to call emergency services immediately
- Be empathetic, clear, and concise`;

// POST /api/chatbot  (protected)
exports.chat = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return res.status(400).json({ success: false, message: "Message is required." });
    }

    if (message.trim().length > 2000) {
      return res.status(400).json({ success: false, message: "Message too long (max 2000 characters)." });
    }

    const fullPrompt = `${SYSTEM_CONTEXT}\n\nUser: ${message.trim()}\nAssistant:`;
    const response = await getAIResponse(fullPrompt);

    res.status(200).json({
      success: true,
      message: response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/injury-detection  (protected, multipart/form-data)
exports.detectInjury = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image file is required." });
    }

    const base64Image = req.file.buffer.toString("base64");
    const mimeType = req.file.mimetype;

    const analysis = await analyzeInjuryImage(base64Image, mimeType);

    // Try to parse structured JSON from AI response
    let structured = null;
    try {
      const cleaned = analysis.replace(/```json|```/g, "").trim();
      structured = JSON.parse(cleaned);
    } catch {
      // Raw text response is fine
    }

    res.status(200).json({
      success: true,
      analysis: structured || analysis,
      disclaimer:
        "AI injury detection is not a substitute for professional medical evaluation. Seek emergency care if needed.",
    });
  } catch (error) {
    next(error);
  }
};
