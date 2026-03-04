const { createLogger, transports, format } = require("winston");

// Create a logger instance
const logger = createLogger({
  // Minimum logging level, only messages with "info" or higher will be logged.
  level: "info",
  format: format.combine(format.timestamp(), format.json()),
  // Where the log messages will be written
  transports: [
    new transports.Console(),
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

module.exports = logger;
