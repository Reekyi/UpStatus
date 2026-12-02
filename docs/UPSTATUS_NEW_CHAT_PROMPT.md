# UpStatus | New Chat Continuity Prompt

Before modifying anything, inspect GitHub and both Supabase projects live. Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md` first. Do not trust stale snapshots or assume files from earlier chats have loaded automatically.

## Current task: official 3.6.0 rollout

Ricardo explicitly requested the official UpStatus **3.6.0** release with:
1. Near-instant team chat matching the accepted 3.5.9-beta.1 Realtime-first behavior.
2. Privacy correction so Lohan's private repository entries do not appear to Ricardo.

The current candidate source branch is `release/3.6.0-realtime-and-private-repository-fix`. Its `release.json` is 3.6.0 with empty `preRelease`. The official installer URL must remain:
`https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`

## Verified Production baseline before 3.6.0

- Project: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf`, ACTIVE_HEALTHY, region `sa-east-1`.
- Current Production function `upstatus`: v16 ACTIVE, code reports 3.5.9, SHA `e526e81a7e4f71052a79ad158f903f237c84cccef79b5f60a0043043b9fb08dd`.
- Current Production Realtime DB trigger `upstatus_messages_broadcast` emits `db_change` on exact topic `upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0`.
- Root cause of slow chat: Production userscript was listening to `upstatus-screen-share-live-3-1-1-beta10`, not the topic that the Production trigger actually publishes to. Fix the build constant; do not mutate the DB trigger or create a new topic/subscription.
- Accepted PR #205 is merged to master. Its Realtime-first behavior is the reference: event-driven messages, no unconditional 3-second chat poll, 15-second fallback only while Realtime is disconnected, catch-up on reconnect/focus, optimistic-send dedupe, and 1,000 persisted-message local cache.
- Preserve the accepted rollback function `upstatus-356-beta1`: Production v1 ACTIVE, 3.5.6-beta.1, SHA `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`.

## Verified Staging comparison

- Project `UpStatus Staging`, ref `akbgmmpnnpwcwgcfrltw`, ACTIVE_HEALTHY.
- Function `upstatus-359-beta1`: v2 ACTIVE, 3.5.9-beta.1, SHA `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`.
- Topic `upstatus-screen-share-staging-live-v1` is the Staging DB trigger's current topic. Keep this environment isolated; never deploy any beta to Production.
- Do not overwrite/delete the Staging comparison function or rollback function.

## Private repository bug and expected 3.6.0 behavior

The prior backend skipped creator filtering for repository admins. This caused private rows created by Lohan to appear in Ricardo's All/Personal tabs.
- All/Links: return public rows plus only the authenticated user's own private rows.
- Personal: return only private rows created by the authenticated user.
- Ricardo may manage other users' public/shared rows, but must not see or edit/delete other users' private rows.
- Enforce the rule in the server GET and PATCH/DELETE paths. UI-only filtering is insufficient.
- No migration, table change, or existing-row cleanup is needed.

## Release / quota rules

- Keep Production stable-only. 3.6.0 is an approved stable release, not a beta.
- No database migration, data deletion, Storage cleanup, log deletion, new topic, trigger, project, or polling loop.
- Last supplied dashboard snapshot (2026-12-02): Production Log Ingestion 1.52 GB / 1 GB (152%), Egress 2.57 / 5 GB, DB 45 / 500 MB, Storage 0 / 1 GB, Log Query 1.62 / 100 GB. This is not a fresh live meter. Never claim usage returned within quota without rechecking.
- Validate generated 3.6.0 userscript/backend, exact Production topic, repository privacy filters, syntax and existing Staging build. After deployment verify health, update-info and served installer metadata. Cross-user instant delivery still needs browser verification; don't claim it was tested if only endpoints were checked.

Continue from live repository/runtime state, not from earlier chat claims. Preserve all existing users, data, permissions, history and functions unless explicitly authorized otherwise.
