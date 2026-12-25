# PartyMapper

PartyMapper is a single-user worldwide political map editor. The local installation must work offline after setup. Keep the server bound to loopback and personal maps and profile edits in the browser workspace. Cloudflare Pages serves the static build. Start with [README.md](README.md) and [docs/development.md](docs/development.md).

## Verification

- Run `npm test` and `npm run test:browser` after relevant changes. Use `npm run build:pages` to verify the deployment bundle.
- Run all nine browser suites with isolated temporary profiles and remote requests blocked. Preserve the assertions, error checks and full catalog coverage. Diagnose timeouts with the standalone commands in the developer guide. A retry or partial run cannot replace a passing full run.
- When changing browser scheduling or synchronization, verify consecutive complete runs. Keep concurrency bounded and wait for observable application state. Report failures with the suite and operation that failed.
- When changing party ordering, test organization nesting in **Election result** order and individual rows in the other sort modes. Profile completeness can rank roots. A sparse profile must still appear under an eligible host of the same status tier. Preserve independent allies, regional restrictions and historical status distinctions.

## Data and geography

- Use ISO alpha-2 territory IDs and ISO 3166-2 region IDs where available. Keep geography and selections independent.
- Whenever adding a new country, check for strictly regional/subnational parties; if any exist, add minimal subdivisions in `scripts/build-geography.mjs` (rebuilding `data/geography.json`) — keep regions with identical party availability merged together instead of splitting every province/state unnecessarily — and assign exact `regions` codes to every strictly regional party.
- Parliaments that overlap ordinary territory, such as the Sámi Parliaments, are optional layers defined in `web/assemblies.js`, not regions. See `docs/geography.md`.
- Preserve stable party IDs, aliases, source attribution, license evidence and documented manual corrections. A lack of a dissolution date does not verify activity.
- Preview imports with `npm run update:parties -- --dry-run`. Check [docs/data-maintenance.md](docs/data-maintenance.md) before writing. Keep hand-maintained coverage notes separate from generated reports.

## Delivery

- Document changes and unresolved gaps in `WORK.md` and `COVERAGE.md`.
- Inspect the staged diff and keep unrelated work out of the commit, including concurrent edits to shared documentation.
- After verifying changes locally, commit and push them to GitHub (`origin/main`) so Cloudflare Pages stays in sync.
