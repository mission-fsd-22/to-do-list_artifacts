# Validation observations — code 0490b82e91193d3ca6ed9172b6b06dd66df4a3b6

Harness: `tests/task-contract-db.js` in `npm run test:db` against disposable
MySQL 8.4; completed with exit 0. The script is the executable source of each
assertion; `db.txt` records completion. No production task route exists yet.

| Case | Example submitted to server validator | Observed |
| --- | --- | --- |
| Valid content | `{format:'quill-delta',version:1,data:{ops:[{insert:'Plan',attributes:{bold:true}},{insert:'\n',attributes:{list:'unchecked'}},{insert:{divider:true}},{insert:'Done\n',attributes:{list:'checked'}}]}}` | Accepted and MySQL JSON round-trip equal, including checklist and divider. |
| Blank Quill document | `{ops:[{insert:'\n'}]}` in version 1 envelope | Accepted. |
| Title, enum and date | Whitespace title, 256 character title, `URGENT`, `ARCHIVED`, `2026-02-30`, `0001-01-01`, and due date before start | Rejected with field-specific `TaskValidationError`; valid title trimmed. |
| Identity/timestamp injection | `accountId`, `modifiedByAccountId`, or `completedAt` alongside valid draft | Rejected as unsupported draft field. |
| Scriptable structure | `{insert:{image:'javascript:alert(1)'}}` or `{attributes:{link:'javascript:alert(1)'}}` | Rejected; arbitrary text remains text, never trusted HTML. |
| Operation count | 2,002 ops with terminal newline | Rejected above 2,000 ops. |
| Text length | 30,002 text code points | Rejected above 30,000 code points. |
| UTF-8 content size | 20,000 emoji plus newline, approximately 80 KiB as UTF-8 text | Rejected above 64 KiB serialized `content`. |
| Terminal newline | `{ops:[{insert:'x'}]}` | Rejected. |
| Referential integrity | Insert with missing `account_id` or `modified_by_account_id` | Both rejected by MySQL FK. |

Empty database migration and repeat produced the exact 12 task columns, types,
nullability, PK, both account FKs, `(account_id, updated_at, id)` index and
ledger versions `001_accounts`, `002_tasks`; task count remained zero.
Upgrade from M1-only schema with one account and session preserved both rows,
added zero tasks, and repeated without change. The M1 account/session harness
also passed after the new migration.
