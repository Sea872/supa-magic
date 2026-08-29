# supabase-magic-link

Generate Supabase magic sign-in links for any project, given a project URL and service role key.

## Setup

```bash
npm install
cp .env.example .env
```

Fill in `.env`:

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

You need the **service role** key (admin), not the anon key. Find both in your Supabase dashboard under **Project Settings → API**.

## CLI

```bash
# magic sign-in link (default)
npm run magic-link -- you@example.com

# password recovery link
npm run magic-link -- you@example.com recovery
```

Or pass credentials inline:

```bash
SUPABASE_URL=https://xxxx.supabase.co SUPABASE_SERVICE_ROLE_KEY=eyJ... npm run magic-link -- you@example.com
```

Supported link types: `magiclink`, `recovery`, `signup`, `invite`.

## Module

```js
const { generateMagicLink } = require("supabase-magic-link");

const { actionLink } = await generateMagicLink({
  url: "https://xxxx.supabase.co",
  serviceRoleKey: "eyJ...",
  email: "you@example.com",
  type: "magiclink", // optional, default
});
```

## Security

The generated link signs you in **as that user**. Treat it like a password:

- Do not paste it into chat, tickets, or screenshots
- Open it in a fresh private/incognito window
- Links are single-use and expire (default 1 hour)
