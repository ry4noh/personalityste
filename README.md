# Personality Play — Stage 1 personality prototype

A mobile-first personality game designed around a 390 × 844 px viewport. It explores a participant's stress response through five scored statements. Interested participants can then provide their demographics and phone number for a personal follow-up.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

For a production check:

```bash
npm run lint
npm run build
```

The generated `dist` folder can be deployed directly, or the repository can be imported into Vercel with the Vite preset.

## Prototype scoring

Each answer is worth 0–4 points, for a total of 0–20. The final item is reverse-scored:

- 0–6: **The Steady One** — grounded responder
- 7–13: **The Bounce-Back One** — responsive balancer
- 14–20: **The Feels-It-Deep One** — sensitive responder

Higher totals indicate greater stress sensitivity. They are used only to select a descriptive style and are not presented as marks or grades.

This is intentionally a lightweight engagement prototype, not a validated psychometric assessment. Interested participants' details are submitted to a private Supabase table.

## Supabase setup

1. Create a Supabase project.
2. Open its SQL Editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env`.
4. Add the project's URL and publishable key to `.env`.
5. Restart the development server.

The included policy permits public inserts with contact consent but does not permit public reads, updates, or deletes. Review submissions through the private Supabase Table Editor.

If the table was created before the stress-response update, run `supabase/migrate_productivity_to_stress.sql` once in the Supabase SQL Editor.
