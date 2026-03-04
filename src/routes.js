const express = require("express");
const logger = require("./logger");
const counter = require("./counter");

const router = express.Router();

// Helper for endpoint logging format:
// [ENDPOINT] HTTP_METHOD '/path'

function logEndpoint(req) {
  logger.info(`[ENDPOINT] ${req.method} '${req.path}'`);
}

// Optional root route
router.get("/", (req, res) => {
  logEndpoint(req);
  res.status(200).send("Hello");
});

router.get("/counter-increase", (req, res) => {
  logEndpoint(req);
  const value = counter.increase();
  res.status(200).json({ count: value });
});

router.get("/counter-read", (req, res) => {
  logEndpoint(req);
  const value = counter.read();
  res.status(200).json({ count: value });
});

router.get("/counter-reset", (req, res) => {
  logEndpoint(req);
  const value = counter.reset();
  res.status(200).json({ count: value });
});

module.exports = router;
