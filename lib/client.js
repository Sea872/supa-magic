const axios = require("axios");
const { resolveConfig } = require("./config");

/**
 * @param {object} [config] - Optional overrides; falls back to env vars
 * @returns {import('axios').AxiosInstance}
 */
function createClient(config = {}) {
  const { url, serviceRoleKey } = resolveConfig(config);

  return axios.create({
    baseURL: url,
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    },
  });
}

module.exports = { createClient };
