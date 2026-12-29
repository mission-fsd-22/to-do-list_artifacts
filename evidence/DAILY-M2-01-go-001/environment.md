# Evidence environment

- Code commit: `0490b82e91193d3ca6ed9172b6b06dd66df4a3b6`.
- Windows local runner; Node `24.24.0` selected via `npm exec --yes --package=node@24.24.0 --`; machine default Node remains `24.19.0`.
- MySQL Server 8.4 installed `mysqld` starts isolated temporary data directories on loopback with dynamically chosen ports. Tests create disposable databases/users, stop the daemon, and remove the temporary data directory in `finally`. The persistent MySQL service is untouched.
- Installed tools: ESLint `10.17.0`, Prettier `3.10.3`, mysql2 `3.27.0`, Playwright Test `1.66.1`; `npm test` uses its Chromium project.
- Exact commands, all exit 0: `npm exec --yes --package=node@24.24.0 -- npm run lint`; `npm exec --yes --package=node@24.24.0 -- npm run format:check`; `npm exec --yes --package=node@24.24.0 -- npm run test:db`; `npm exec --yes --package=node@24.24.0 -- npm test`.
- Application JS scope for lint/format: `src`, `tests`, `playwright.config.js`, `eslint.config.js`. Changed JS: `src/migrate.js`, `src/task-contract.js`, `tests/db-integration.js`, `tests/task-contract-db.js`. Prototype and Atlas artifacts are outside the configured scope. No exemptions.
