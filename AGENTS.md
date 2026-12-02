## Live verified checkpoint (2026-12-02; 3.6.1-beta.3 development)

- Stable Production: **3.6.0** in project `mvjqunhjxkbfcrxkjtgf`, function `upstatus`. No beta deployment to Production.
- Production and Staging are both in `sa-east-1`. Prior Production client code forced requests to `us-west-2`, adding cross-region database round trips. Candidate builds now route both environments to `sa-east-1`.
- Staging project: `akbgmmpnnpwcwgcfrltw`, ACTIVE_HEALTHY. Candidate function: `upstatus-361-beta1`; version `3.6.1-beta.3`.
- Preserved Staging comparison `upstatus-359-beta1` v2, hash `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`.
- Preserved Production rollback `upstatus-356-beta1` v1, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`.
- Realtime topic remains `upstatus-screen-share-staging-live-v1` in Staging. Production keeps its own topic. No database/schema changes.
- Beta.3 makes the favicon counter dominate the 16px icon with 48/54/58 SVG-unit text sizing; the original favicon remains a subtle watermark.
- Staging and Production have separate Supabase data stores. Messages, user rows, profiles, saved repository items and Storage files do not automatically synchronize.



- Stable Production: **3.6.0**, manifest `release.json` on `master`; official function `upstatus` in project `mvjqunhjxkbfcrxkjtgf`. Do not deploy this candidate to Production.
- Production and Staging projects are both in `sa-east-1`. The previous Production userscript pinned all API requests to `us-west-2`, adding cross-region latency to every chat/status/database round trip. Candidate code uses `sa-east-1` for both projects.
- Staging project: `akbgmmpnnpwcwgcfrltw` (`UpStatus Staging`, ACTIVE_HEALTHY).
- Preserved comparison: Staging `upstatus-359-beta1`, v2 ACTIVE, version `3.5.9-beta.1`, hash `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`.
- Preserved rollback: Production `upstatus-356-beta1`, v1 ACTIVE, version `3.5.6-beta.1`, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`.
- Candidate branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`; Staging function: `upstatus-361-beta1`; version: `3.6.1-beta.2`; Realtime topic remains `upstatus-screen-share-staging-live-v1`.
- Realtime chat code path remains shared in the same GitHub repository; the separate project IDs/databases intentionally keep Staging users, messages, repositories and Storage isolated from Production.
- No DB trigger, schema, data or Storage changes are needed. Keep Production untouched until manual multi-user acceptance and explicit stable promotion.



- Stable Production: **3.6.0**, manifest `release.json` on `master`; official function `upstatus` in project `mvjqunhjxkbfcrxkjtgf`. Do not deploy or test this beta in Production.
- Staging project: `akbgmmpnnpwcwgcfrltw` (`UpStatus Staging`, ACTIVE_HEALTHY).
- Preserved comparison: Staging function `upstatus-359-beta1`, v2 ACTIVE, version `3.5.9-beta.1`, hash `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`; do not overwrite it.
- Preserved rollback: Production function `upstatus-356-beta1`, v1 ACTIVE, version `3.5.6-beta.1`, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`.
- Candidate branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`; target function: `upstatus-361-beta1` in Staging only; version `3.6.1-beta.1`; topic reused from current Staging trigger: `upstatus-screen-share-staging-live-v1`.
- Production `upstatus` was confirmed v17 ACTIVE during preflight. The 3.6.0 stable release includes the Production topic correction and private repository isolation. Keep both intact.
- Existing app code already receives committed chat rows through `db_change`. 3.6.1 fixes the favicon's discarded unread count, adds the red halo to the main launcher, and prevents hidden browser tabs from automatically clearing unread messages. No DB schema change or extra Realtime subscription is needed.
- Last supplied Production quota snapshot is historical: Log Ingestion 1.52 GB / 1 GB (152%). Recheck the live meter before any future stable promotion; do not delete logs or application data.

# UpStatus agent instructions

**Entry point for every AI-assisted UpStatus task.** Before making changes:
1. Read `docs/UPSTATUS_RELEASE_PROTOCOL.md` completely.
2. Read `docs/UPSTATUS_NEW_CHAT_PROMPT.md` and follow its onboarding steps.
3. Inspect live GitHub and both Supabase projects. Never rely only on this file's snapshot.
4. Report the verified stable version, active beta/rollback versions, branches/commits, Production/Staging health, and current quota risk before implementation.
5. **Never deploy or test any beta in Production, including under a separate function slug.** All beta builds and beta data must stay in `UpStatus Staging` (`akbgmmpnnpwcwgcfrltw`). Production is reserved for the approved stable version only.
6. Preserve Supabase Free-plan resources. Do not create projects, paid upgrades, Supabase branches, tables, migrations, Realtime topics/subscriptions or polling loops without explicit architectural need. Avoid verbose logs, broad/repeated queries, high-frequency polling and unnecessary broadcasts.
7. Never delete Supabase-managed logs to try to reverse Log Ingestion: deleting retained history does not reverse bytes already ingested. Reduce future log generation instead. Never delete user data or historical application records without explicit authorization.
8. Never claim a blank chat automatically loaded repository context. The user must paste the new-chat prompt.

## Live verified checkpoint (2026-12-02; 3.6.0 rollout in progress)

- Current Production stable before this release: **3.5.9**, empty `preRelease`; official installer remains `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Production project: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf`, region `sa-east-1`, ACTIVE_HEALTHY.
- Production official function `upstatus`: v16 ACTIVE, embedded backend version **3.5.9**, source hash `e526e81a7e4f71052a79ad158f903f237c84cccef79b5f60a0043043b9fb08dd`.
- Production `public.messages` trigger `upstatus_messages_broadcast` is confirmed to emit `db_change` on topic `upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0`. The 3.5.9 Production userscript incorrectly subscribed to `upstatus-screen-share-live-3-1-1-beta10`; this mismatch explains why Realtime delivery was not instant. Do not alter the database trigger/topic. 3.6.0 corrects the generated Production userscript to subscribe to the existing topic.
- Current candidate branch: `release/3.6.0-realtime-and-private-repository-fix`; release manifest set to **3.6.0**. User explicitly requested the official 3.6.0 release in this conversation.
- The accepted Realtime-first implementation from PR #205 is merged to master. Staging comparison remains `upstatus-359-beta1` in project `akbgmmpnnpwcwgcfrltw`, ACTIVE v2, hash `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`, version **3.5.9-beta.1**, isolated topic `upstatus-screen-share-staging-live-v1`. Preserve it; do not deploy any beta to Production.
- Accepted rollback function `upstatus-356-beta1`: Production v1 ACTIVE, version **3.5.6-beta.1**, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Preserve it.
- The 3.5.9 private-repository visibility defect was caused by the admin GET query skipping creator filtering for private rows. 3.6.0 must return public items plus the current user's own private items in the All/Links views, and only the current user's private items in Personal. Ricardo may still manage other users' public items; private items remain creator-only, including against the repository-admin permission.
- No schema migration, table rebuild, data deletion, Storage cleanup, log deletion, additional Realtime topic/trigger, project, or polling loop is required.
- Quota risk: last supplied Production dashboard snapshot (2026-12-02) showed Log Ingestion **1.52 GB / 1 GB (152%)**, Egress 2.57 / 5 GB, Database 45 / 500 MB, Storage 0 / 1 GB, Log Query 1.62 / 100 GB. These are not a fresh live meter. Never claim the meter is back within quota without rechecking the dashboard.

## Security and persistent project rules

- Production custom-session auth uses opaque tokens hashed in `public.upstatus_sessions`, then resolves the server-side account row in `public.users`. It is not Supabase Auth.
- Ricardo's repository-admin permission is independent of the existing `implementation_admin` role. Only canonical Production `public.users.id=2` with `can_manage_all_repositories=true` is authorized; the DB constraint `users_repository_admin_identity_check` prevents any other persistent ID/name from carrying the flag. Lohan (id 1) and Guilherme (id 3) remain false.
- Backend Edge Function enforces administrator access for repository listing and cross-owner PATCH/DELETE. Never rely on displayed names, client-provided profile/role or UI visibility.
- Existing custom-session auth and the `implementation_admin` role behavior must remain unchanged.
- No schema migration, table rebuild, destructive data cleanup, Storage cleanup or log deletion is part of the 3.5.9 beta.
- Keep the release protocol as the authority for validation, deployment, rollback and quota guardrails.
