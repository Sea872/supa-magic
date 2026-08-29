/**
 * Resolve Supabase credentials from explicit options or environment variables.
 *
 * @param {object} [overrides]
 * @param {string} [overrides.url] - Supabase project URL
 * @param {string} [overrides.serviceRoleKey] - Service role key (admin)
 * @returns {{ url: string, serviceRoleKey: string }}
 */
function resolveConfig(overrides = {}) {
  const url = overrides.url || process.env.SUPABASE_URL;
  const serviceRoleKey =
    overrides.serviceRoleKey ||
    overrides.key ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SERVICE_KEY ||
    process.env.SUPABASE_KEY;

  if (!url) {
    throw new Error(
      "Missing Supabase URL. Set SUPABASE_URL or pass { url }."
    );
  }
  if (!serviceRoleKey) {
    throw new Error(
      "Missing service role key. Set SUPABASE_SERVICE_ROLE_KEY (or SERVICE_KEY) or pass { serviceRoleKey }."
    );
  }

  return {
    url: url.replace(/\/$/, ""),
    serviceRoleKey,
  };
}

module.exports = { resolveConfig };
