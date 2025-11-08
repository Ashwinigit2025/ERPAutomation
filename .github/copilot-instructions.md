## Purpose
Short, actionable guidance for AI coding agents working on this Cypress-based test repo.

## Big picture
- This repository is a Cypress automation test suite (Cypress v9.x in devDependencies).
- Tests live under `cypress/integration` and `cypress/e2e` (legacy and newer layouts present).
- Support code and reusable commands are in `cypress/support/` and test fixtures live in `cypress/fixtures/`.

## Key files to inspect first
- `package.json` — minimal scripts; install and run Cypress with npx or npm scripts.
- `cypress.config.js` — current config uses `defineConfig` and configures `e2e` node events.
- `cypress/support/commands.js` — place to add shared commands / app-level helpers.
- Example test: `cypress/integration/leaves257.cy.js` — shows common patterns (direct visits, hard-coded selectors, credential usage).

## Typical developer workflows (how to run and debug)
- Install deps: `npm ci` or `npm install`.
- Open Cypress UI (interactive): `npx cypress open` (PowerShell: `npx cypress open`).
- Run headless: `npx cypress run`.

Note: `package.json` currently has no custom test script; prefer the `npx` commands above.

## Project-specific patterns and conventions
- Tests often use direct CSS selectors (classes and nth-child). These are fragile — prefer adding or using `data-cy` attributes when editing tests or components.
- Credentials and environment values are hard-coded in tests (see `leaves257.cy.js`). If you change tests, move secrets into Cypress environment variables (`cypress.env.json`) or `CYPRESS_*` env vars.
- Fixtures exist: `cypress/fixtures/example.json`, `profile.json`, `users.json` — use these for test data instead of inlining.
- `cypress/support/commands.js` is currently a template. Add reusable commands there (login, navigateTo, etc.) and call them from tests to reduce duplication.

## Integration and dependencies
- Primary dependency: Cypress (devDependency ^9.7.0).
- Tests interact with a running web app (examples use `https://dev.otplx.com/`). Ensure the target environment is reachable when running CI/local tests.

## Examples for agents (snippets to follow project practice)
- When refactoring `leaves257.cy.js`, extract the login sequence into a command in `cypress/support/commands.js` and call `cy.login()` from the test.
- Replace brittle selectors like `.submenu > :nth-child(2)` with `cy.get('[data-cy="menu-leaves"]').click()` — if `data-cy` doesn't exist, add it in the app or rely on more stable attributes.

## What to avoid / watch for
- Do not commit secrets. If you find credentials in tests, flag them and propose moving to env vars.
- Avoid large, unrelated changes in a single PR. Prefer small refactors: tests -> extract helper -> update tests that use it.

## Where to look for changes and common edits
- To update test runner behavior: edit `cypress.config.js`.
- To change shared helpers: `cypress/support/commands.js`.
- To add data-driven tests: add or update files in `cypress/fixtures/` and reference via `cy.fixture()`.

If anything here looks incomplete or you want more examples from other files, tell me which area to expand (running in CI, migrating to newer Cypress folder layout, or adding example custom commands) and I will iterate.
