const path = require("path");

/**
 * Load .env from cwd when present (optional for CLI usage).
 */
function loadEnv() {
  try {
    require("dotenv").config({
      path: path.resolve(process.cwd(), ".env"),
    });
  } catch {
    // dotenv not installed or .env missing — env vars may still be set
  }
}

module.exports = { loadEnv };
