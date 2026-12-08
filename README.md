# Beau Deaux wine guide (private preview)

Phone-first wine, spirits and sake guide with an AI helper (Beau Deaux).
Unofficial. Product names, photos and tasting notes come from Kobrand Wine & Spirits' public website
and need Kobrand's approval before any public use.

- Static site: index.html, app.js, companion.js, data.js, imgids.js, atlas*.webp
- Server function: api/chat.js (needs the ANTHROPIC_API_KEY environment variable in Vercel)

## Keeping Help current
The in-app Help (the ? button) is written in `help.js`. Whenever a feature changes, update its section there and add a line to `WHATSNEW`.
