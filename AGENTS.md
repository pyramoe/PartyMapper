# PartyMapper

PartyMapper is a local-only, single-user European political map editor. Keep ordinary use offline and keep the server bound to loopback. Preserve source, activity and license evidence during data updates.

- Run `npm test` and `npm run test:browser` after relevant changes.
- Use ISO alpha-2 territory IDs and ISO 3166-2 region IDs where available. Keep geography and selections independent.
- Whenever adding a new country, check for strictly regional/subnational parties; if any exist, add minimal subdivisions in `scripts/build-geography.mjs` (rebuilding `data/geography.json`) — keep regions with identical party availability merged together instead of splitting every province/state unnecessarily — and assign exact `regions` codes to every strictly regional party.
- Parliaments that overlap ordinary territory, such as the Sámi Parliaments, are optional layers defined in `web/assemblies.js`, not regions. See `docs/geography.md`.
- Preserve stable party IDs, source attribution and documented manual corrections. A lack of a dissolution date does not verify activity.
- Document changes and unresolved gaps in `WORK.md` and `COVERAGE.md`.
- After verifying changes locally, commit and push them to GitHub (`origin/main`) so Cloudflare Pages stays in sync.
