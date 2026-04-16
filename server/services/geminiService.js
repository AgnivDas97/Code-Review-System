const { GoogleGenAI } = require("@google/genai");
const config = require("../config/config");

if (!config.apiKey) {
  throw new Error("GOOGLE_API_KEY is not set in environment variables");
}

const ai = new GoogleGenAI({
  apiKey: config.apiKey,
});

async function reviewCode(code, language) {
  try {
    const prompt = `You are an expert code reviewer. Please review the following ${language} code and provide detailed feedback on:
    1. 🔍Code quality and best practices
    2. 🐞Potential bugs or issues
    3. ✅Performance improvements
    4. ⚠️Security concerns
    5. 🚀Suggestions for improvement
    
    Code:
    \`\`\`${language}
    ${code}
    \`\`\`
    
    Please provide your review in markdown format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    throw new Error(`Gemini API Error: ${error.message}`);
  }
}

module.exports = { reviewCode };
