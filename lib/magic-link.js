const { createClient } = require("./client");

/**
 * Generate a Supabase magic sign-in or recovery link for an email.
 *
 * @param {object} options
 * @param {string} options.email
 * @param {'magiclink'|'recovery'|'signup'|'invite'} [options.type='magiclink']
 * @param {string} [options.url] - Supabase project URL (or SUPABASE_URL env)
 * @param {string} [options.serviceRoleKey] - Service role key (or env)
 * @returns {Promise<{ actionLink: string, raw: object }>}
 */
async function generateMagicLink(options) {
  const { email, type = "magiclink", url, serviceRoleKey, key } = options;

  if (!email) {
    throw new Error("email is required");
  }

  const client = createClient({ url, serviceRoleKey, key });
  const { data } = await client.post("/auth/v1/admin/generate_link", {
    type,
    email,
  });

  const actionLink = data?.action_link || data?.properties?.action_link;
  if (!actionLink) {
    const err = new Error("No action_link in Supabase response");
    err.response = { data };
    throw err;
  }

  return { actionLink, raw: data };
}

module.exports = { generateMagicLink };
