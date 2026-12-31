# DAILY-M6-03 data and lifecycle boundary

Code repository: https://github.com/mission-fsd-22/to-do-list; code commit: `2b14d74c25abf98dfa6ebb9539f554e55a9f0eeb`. Predecessor code before ticket: `HEAD~2` (`31443c1e8e44fe9f7a2d68801fff7f7edbccd489`).

- Existing schema: `accounts` 1:N `sessions`, `accounts` 1:N owned `tasks`, and `accounts` 1:N last-modified `tasks`; `schema_migrations` records versions 001–003. D-15 confirms no structure or query change.
- Proposed/implemented migration or production data: none. `git diff HEAD~2 HEAD -- src/migrations src/account-repository.js src/task-repository.js` is empty.
- Ephemeral fixture SQL: exact first-argument literals of all `root.query` calls in the four old entrypoints versus three DB entrypoints, four flow specs and the live harness: 133 before, 133 after, equal multisets. Database/user/grant and test fault queries remain in those entrypoints; no test seed migration.
- Duplicate lifecycle occurrence search in four old entrypoints: `--initialize-insecure` 4, `--datadir=` 9, `src/migrate.js` 5, `src/server.js` 3. After extraction in those entrypoints: each 0; `tests/support/disposable-fixture.js` owns initialization, daemon, migration and server child lifecycle. `tests/support/live-harness.js` owns Playwright setup/teardown and named capture mode.
- Empty state: `db-integration.js` checks accounts/sessions/tasks zero after fresh migrations, `task-contract-db.js` checks no task seed and repeat migration, `task-api-db.js` checks first create/read and two-account isolation. Temporary directories are removed by fixture close; `disposable-fixture-failure.js` checks normal close, server failure and initialization failure.
