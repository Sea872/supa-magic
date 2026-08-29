#!/usr/bin/env node
/**
 * CLI: generate a Supabase magic sign-in link for an email.
 *
 *   node bin/magic-link.js you@example.com
 *   node bin/magic-link.js you@example.com recovery
 *
 * Credentials (any one source):
 *   - SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY env vars
 *   - .env file in the current directory
 *
 * The printed link signs you in AS that user. Treat it as a password.
 */
const { loadEnv, generateMagicLink, resolveConfig } = require("..");

loadEnv();

const email = process.argv[2];
const type = process.argv[3] || "magiclink";

if (!email) {
  console.error("usage: supabase-magic-link <email> [magiclink|recovery|signup|invite]");
  process.exit(1);
}

(async () => {
  const { url } = resolveConfig();
  console.log(`project : ${url}`);
  console.log(`email   : ${email}`);
  console.log(`type    : ${type}\n`);

  try {
    const { actionLink } = await generateMagicLink({ email, type });

    console.log("ACTION LINK (treat as a password — do not share):\n");
    console.log(actionLink);
    console.log("\nOpen it in a fresh private window.");
    console.log("Check whether the mailbox ALSO received an email — that tells you");
    console.log("if running this against a real customer would notify them.");
  } catch (err) {
    const status = err?.response?.status;
    const body = err?.response?.data;
    console.error(
      `failed: ${status || ""} ${err.message}`,
      body ? JSON.stringify(body) : ""
    );
    if (body && !err.message.includes("action_link")) {
      console.log("\nRaw response:");
      console.log(JSON.stringify(body, null, 2));
    }
    process.exit(1);
  }
})();
