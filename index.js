const { resolveConfig } = require("./lib/config");
const { createClient } = require("./lib/client");
const { generateMagicLink } = require("./lib/magic-link");
const { loadEnv } = require("./lib/load-env");

module.exports = {
  resolveConfig,
  createClient,
  generateMagicLink,
  loadEnv,
};
