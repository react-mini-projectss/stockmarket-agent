const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyzeNews(headline) {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
  Analyze this stock news:
  "${headline}"

  Return ONLY valid JSON:
  {
    "company": "",
    "sentiment": "Positive/Negative/Neutral",
    "impact": "Low/Medium/High",
    "reason": "",
    "isBigNews": true/false
  }
  `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return JSON.parse(text);
}

module.exports = analyzeNews;
