# My Five backend expansion — local compatibility implementation

Client date: 2026-11-04. Branch `codex/myfive-backend-implementation`. No hosted activation or migration execution.

## Changes

The canonical connections route removes both five-active count rejections for add and reactivation. Session-derived ownership, status allowlists, deployment guard, existing canonical routes, relationship lineage and consent controls remain. The touched status transition now compares its freshly read status and updated_at in the PATCH predicate, and requires exactly one matching owner/id/status acknowledgment. It does not claim client-stale revision protection; the dedicated person action endpoint retains its existing versioned contract. Add also requires exactly one matching owner/id/praying acknowledgment. Uncertain add outcomes instruct reload before another attempt, never automatic retry.

A narrow security correction aligns the connections endpoint with the existing person endpoint: GET/POST only, cross-origin POST rejection when Origin is present, bounded 14,000-byte UTF-8 body and object/JSON validation. Missing Origin retains the existing canonical convention. No new Auth system is introduced.

`my-five-pagination.mjs` defines a bounded page contract: default25/max50, immutable `created_at DESC,id DESC`, one extra row as positive hasMore evidence. Cursor is nonsecret navigation data containing owner, exact search/status/page-size scope and tuple; it is not a permission or signed authority. Every query still derives owner from the session and applies the owner filter/RLS. Input values are strictly validated and URL encoded. Ordering compares microseconds and normalized UUIDs, avoiding updated_at movement. Cursor replay under another owner/query is rejected.

Returned rows must match owner, status, requested literal name search, ordering and cursor boundary. Only the explicit legacy contact fields leave the helper; internal owner_id and unexpected provider fields cannot leak. Search is trimmed, bounded, case-insensitive literal substring over names only; no private-note search, wildcard operators or raw PostgREST expression input. Unicode/database collation differences fail closed rather than silently return unrelated results.

The API retains reachContacts for canonical compatibility and adds reachPage version1 metadata. `view=reach` fetches only this bounded list. `hasMore` means one extra row was observed; false is not proof of full coverage if a provider row cap truncates a response. `total:null`, `scope:filtered-page`, `completeness:unverified` make that explicit. Require provider row cap >=51 and full isolated pagination acceptance before hosting. Pages are not an MVCC snapshot: newer inserts require refresh; deletes/mutable filter membership can alter a later page. No exact aggregate count is derived from loaded rows.

The canonical client always shows add, uses approved encouragement, name/status filters, next/first-page controls and truthful sample counts. Query generations/abort prevent stale page responses. Existing auth-change/session-change/pagehide/hidden boundaries clear private rows, drafts and pending requests; explicit full-page reload is required after invalidation. Late mutations are generation-bound and cannot repopulate a changed session. No automatic repeat of uncertain writes occurs.

Dashboard projection remains six rows, now stably ordered. It no longer says “up to five” or “of five,” exposes `projection:bounded-sample`, and warns that displayed due follow-ups are not the complete reminder list. Existing strict read-model max-five and fixed Share fixture limits remain unchanged: those are separate bounded contracts, not a CRM cap. Full due-reminder selection and a versioned broader read projection remain separate integration work.

## SQL proposal — unexecuted

`proposed-cap-correction.sql` is deliberately outside migrations and has no migration number. It replaces only the old trigger function’s count/rejection logic. It retains the same function identity, SECURITY DEFINER, empty search_path, active-status branching, advisory owner transaction lock, and EXECUTE revocations. Existing trigger, table/column grants, RLS ownership, status constraints, system timestamps, unique linked identities and lineage locks are untouched. No SQL was executed. Runtime RLS, catalog, concurrency and rollback acceptance require separately authorized disposable/isolated validation. Never delete or pause excess contacts to restore a numerical limit.

## Validation and limitations

Implementation checks: 34 focused/retained unit tests (8 new pagination tests included), TypeScript, targeted lint, static Next build and Netlify validation. Separate validation/security agents exercise actual source with mocked transport; their counts are independent suites, not additive unique totals. Exact source/evidence commits are recorded by the coordinator.

Initial release is adults-only per owner decision; no new age schema or inferred age enforcement is introduced. Privacy owner, age-proof boundary, retention/withdrawal rules and hosted acceptance are unresolved release gates. No live reach counts, permissions or provider settings were checked.

No production, hosted Auth, account creation, SQL execution, numbered migrations, messages/payments, deployment/reservation, push or merge. All 280 migrations and 40 protected operator files remain unchanged; original application candidate preserved. Diagnostic allowance consumed; deployment reservation unused.
