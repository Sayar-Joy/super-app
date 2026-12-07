# AGENTS.md

Rules for any AI coding agent working in this repo.

## What this is

A launcher (`public/index.html`) that opens mini apps in `public/apps/<folder>/`, plus a
Hono backend in `src/index.ts` served under `/api`. Deployed to Vercel as one project.

## Rules

1. **Read `openapi.json` before writing any code that calls `/api`.** Use only the paths,
   parameters and response shapes it lists. If a route you need is not there, stop and say so —
   do not invent one.
2. **One mini app per request.** Touch only `public/apps/<folder>/` and one line in
   `public/apps.json`. Do not edit the launcher (`public/index.html`, `launcher.js`,
   `launcher.css`) or other mini apps.
3. **Plain HTML, CSS and JavaScript** in `public/`. No frameworks, no build step, no npm packages
   in the browser.
4. **`localStorage` keys start with the folder name** (`sip.amount`, never `amount`).
5. **Never put a secret in `public/`.** Everything there is public. Secrets live in `src/` via
   `process.env`, and in `.env` (never committed).
6. **Show user input with `textContent`, never `innerHTML`.**
7. Do not change `src/` unless asked. If you do, run `npm run openapi` and commit the updated
   `openapi.json` in the same commit.
