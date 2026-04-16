const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

const logFile = path.join(logsDir, "app.log");

function log(level, message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${level}: ${message}\n`;
  console.log(logMessage);
  fs.appendFileSync(logFile, logMessage);
}

module.exports = {
  info: (message) => log("INFO", message),
  error: (message) => log("ERROR", message),
  warn: (message) => log("WARN", message),
  debug: (message) => log("DEBUG", message),
};
