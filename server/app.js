const express = require("express");
const cors = require("cors");
const config = require("./config/config");
const logger = require("./utils/logger");
const codeReviewRoutes = require("./routes/codeReview.routes");

const app = express();

app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

logger.info("Application started");

app.use("/api", codeReviewRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "Server is running", timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  logger.error(`Unhandled error: ${err.message}`);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    message: config.nodeEnv === "development" ? err.message : undefined,
  });
});

module.exports = app;
