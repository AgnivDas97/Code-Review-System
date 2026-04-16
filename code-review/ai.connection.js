import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
  apiKey: "AIzaSyBYtJxzGAPo8NWmqDtGvjNuxjkcwTr-C9k"
});


const codeToReview = `
function add(a, b) {
  return a + b;
}
`;

const prompt = `
  You are an expert Senior Full-Stack Developer. 
  Please review the following code snippet and provide a structured review:

  ### 🔍 Quick Summary
  (Briefly explain what the code does)

  ### ✅ Strengths
  (What was done well?)

  ### ⚠️ Improvements & Suggestions
  * **Efficiency:** Are there faster ways to do this?
  * **Readability:** Is the naming clear? Is it too complex?
  * **Security:** Are there vulnerabilities (SQLi, XSS, exposed keys)?

  ### 🚀 Refactored Version
  (Provide a "cleaner" version of the code)

  ---
  Code to review:
  ${codeToReview}
`;

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  console.log(response.text);
}

//?  3. Proper execution handling
(async () => {
  console.log("Starting review...");
  const feedback = await main();
  if (feedback) {
    console.log("Code Review Feedback:", feedback);
  }
})()