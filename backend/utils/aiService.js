const axios = require("axios");

/**
 * Unified AI service — supports Gemini (default) and OpenAI.
 * Set AI_PROVIDER=openai or AI_PROVIDER=gemini in .env
 */

const callGemini = async (message) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY not configured.");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

  const response = await axios.post(url, {
    contents: [{ parts: [{ text: message }] }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
    },
    safetySettings: [
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
    ],
  });

  const candidate = response.data?.candidates?.[0];
  if (!candidate) throw new Error("No response from Gemini.");
  return candidate.content.parts[0].text;
};

const callOpenAI = async (message) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY not configured.");

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a knowledgeable and compassionate healthcare assistant. Provide helpful, accurate health information. Always remind users to consult a qualified healthcare professional for medical decisions.",
        },
        { role: "user", content: message },
      ],
      max_tokens: 1024,
      temperature: 0.7,
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.choices[0].message.content;
};

/**
 * Analyse an image using AI for injury detection.
 * @param {string} base64Image - base64-encoded image
 * @param {string} mimeType - e.g. "image/jpeg"
 */
const analyzeInjuryImage = async (base64Image, mimeType = "image/jpeg") => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY not configured for image analysis.");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent?key=${apiKey}`;

  const prompt =
    "Analyze this image for visible injuries or skin conditions. Classify it as one of: burn, cut, rash, bruise, or none. Provide: (1) classification, (2) severity (mild/moderate/severe), (3) recommended first aid steps, (4) whether emergency care is needed. Be concise and accurate.";

  const response = await axios.post(url, {
    contents: [
      {
        parts: [
          { text: prompt },
          { inlineData: { mimeType, data: base64Image } },
        ],
      },
    ],
  });

  const candidate = response.data?.candidates?.[0];
  if (!candidate) throw new Error("No response from Gemini Vision.");
  return candidate.content.parts[0].text;
};

const getAIResponse = async (message) => {
  const provider = (process.env.AI_PROVIDER || "gemini").toLowerCase();
  if (provider === "openai") return callOpenAI(message);
  return callGemini(message);
};

module.exports = { getAIResponse, analyzeInjuryImage };
