const { reviewCode } = require("../services/geminiService");
const logger = require("../utils/logger");

async function submitCodeForReview(req, res) {
  try {
    const { code, language = "javascript" } = req.body;

    if (!code || code.trim() === "") {
      return res.status(400).json({
        success: false,
        error: "Code snippet is required",
      });
    }

    logger.info(`Reviewing ${language} code - Length: ${code.length}`);

    const feedback = await reviewCode(code, language);

    res.json({
      success: true,
      feedback,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error(`Code review error: ${error.message}`);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to review code",
    });
  }
}

module.exports = { submitCodeForReview };
