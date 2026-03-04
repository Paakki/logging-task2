const express = require("express");
const logger = require("./logger");
const routes = require("./routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Attach routes
app.use("/", routes);

// Start server
const server = app.listen(PORT, () => {
  logger.info("[MAIN] Starting");
  logger.info(`[MAIN] Listening on port ${PORT}`);
});

// Graceful shutdown for Ctrl+C.
//Allows "[MAIN] Stopping" requirement.

process.on("SIGINT", () => {
  logger.info("[MAIN] Stopping");
  server.close(() => process.exit(0));
});

// Export app for testing with Supertest
module.exports = app;
