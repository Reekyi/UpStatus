# UpStatus agent instructions

**Entry point for every AI-assisted UpStatus task.** Before making changes:
1. Read `docs/UPSTATUS_RELEASE_PROTOCOL.md` completely.
2. Read `docs/UPSTATUS_NEW_CHAT_PROMPT.md` and follow its onboarding steps.
3. Inspect live GitHub and both Supabase projects. Never rely only on this file's snapshot.
4. Report the verified stable version, active beta/rollback versions, branches/commits, Production/Staging health, and current quota risk before implementation.
5. Never deploy an unapproved beta to official Production `upstatus` or the stable installer. A dedicated function in the existing Production project is allowed only for Ricardo-authorized live-team interoperability; identify that shared-data behavior clearly.
6. Preserve Supabase Free-plan resources. Do not create projects, paid upgrades, Supabase branches, tables, migrations, Realtime topics/subscriptions or polling loops without explicit architectural need. Avoid verbose logs, broad/repeated queries, high-frequency polling and unnecessary broadcasts.
7. Never delete Supabase-managed logs to try to reverse Log Ingestion: deleting retained history does not reverse bytes already ingested. Reduce future log generation instead. Never delete user data or historical application records without explicit authorization.
8. Never claim a blank chat automatically loaded repository context. The user must paste the new-chat prompt.

## Live verified checkpoint (2026-12-02)

- Official stable manifest: **3.5.8**, empty `preRelease`, installer remains `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Latest observed `master` commit: `3b86f4ac199a0da5c08e6ec4644cb3ef49207d69` (presence-probe timeout hardening).
- Production project: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf`, region `sa-east-1`, ACTIVE_HEALTHY.
- Official Production function: `upstatus` v14 ACTIVE, source hash `2b22830a565aa120b1da806b067360df3b48e9dc8ca84421bd81028fb0705373`, embedded backend version **3.5.8**.
- Accepted rollback reference: Production `upstatus-356-beta1` v1 ACTIVE, version **3.5.6-beta.1**, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Do not delete or overwrite.
- Current candidate: `3.5.9-beta.1`, branch `beta/3.5.9-beta.1-realtime-first-chat-log-budget`, PR #205 Draft. Dedicated runtime slug `upstatus-359-beta1` is deployed and ACTIVE v1 in Production; deployment SHA `7074ddd978990550ea2c919f79db98e385f8017205388e3a4fdd32ec970de663`. Runtime `/health` and `/api/update-info` return `3.5.9-beta.1`. GitHub Actions validation passed for the beta code; the latest branch validation run #2625 also completed successfully after documentation-only updates. Supabase Preview was skipped. Manual multi-user browser acceptance remains pending. The beta shares the existing Production database, Storage and Realtime topic so Ricardo, Lohan and Guilherme can test together. Keep official `upstatus` and stable manifest untouched. The separate Staging project remains unmodified.
- Staging project: `UpStatus Staging`, ref `akbgmmpnnpwcwgcfrltw`, region `sa-east-1`, ACTIVE_HEALTHY. No Staging changes are part of this candidate.

## Current quota risk (dashboard snapshot, 2026-12-02)

The user-provided Production dashboard showed the current billing cycle:
- Log Ingestion: **1.52 GB / 1 GB (152%)**.
- Egress: 2.57 GB / 5 GB.
- Database: 45 MB / 500 MB.
- File Storage: 0 / 1 GB.
- Log Query: 1.62 GB / 100 GB.
- Monthly active users: 0 / 50,000.

Read-only Production log queries for the preceding 24 hours found about 291,700 log records. The largest repeated PostgREST route counts were `upstatus_typing` GET 30,049; `upstatus_profiles` GET 29,774; `messages` GET 29,750 plus HEAD 29,595; `chat_reads` GET 29,734; `upstatus_state` GET 20,225; `users` PATCH 18,467 and GET 17,190. Function-edge logs included about 31,749 `/api/chat?fast=1` calls and 16,137 `/api/remote-status` calls. These were 24-hour request/log counts, not the monthly GB meter.

The old client called `loadChat()` every 3 seconds even while connected to Realtime. Each fast chat request also caused repeated messages, profiles, typing, read-state and unread-count queries. This correlated exactly with the high-volume route records. The database already has `upstatus_messages_broadcast`, which sends `db_change` over the existing Realtime topic after message writes. Prefer this existing delivery path; do not create another topic, DB trigger or table.

The 3.5.9 beta changes chat to Realtime-first:
- Realtime message inserts/edits/deletes update the UI directly.
- Reconnect performs a catch-up fetch and checks queued remote commands.
- Chat and remote-status polling run only as a 15-second safety fallback when Realtime is disconnected; visibility/focus also performs recovery.
- Typing uses the same existing Realtime topic, retaining a low-frequency DB reconciliation for compatibility with older clients.
- In-memory chat cache retains the newest 1,000 persisted messages plus pending/optimistic local messages.
- The redundant post-insert `chat_fast` broadcast is removed because the database trigger already publishes the committed row.
- Existing status/heartbeat cadence, auth, permissions, chat history, attachments and unread recovery must remain intact.

The dashboard meter is scoped to the current billing cycle. Do not imply that manually deleting old logs will reduce already-metered ingestion; only prevent future log generation. Re-check the dashboard after the beta has been used under normal load. Do not claim the new monthly total is within quota until observed.

## Security and persistent project rules

- Production custom-session auth uses opaque tokens hashed in `public.upstatus_sessions`, then resolves the server-side account row in `public.users`. It is not Supabase Auth.
- Ricardo's repository-admin permission is independent of the existing `implementation_admin` role. Only canonical Production `public.users.id=2` with `can_manage_all_repositories=true` is authorized; the DB constraint `users_repository_admin_identity_check` prevents any other persistent ID/name from carrying the flag. Lohan (id 1) and Guilherme (id 3) remain false.
- Backend Edge Function enforces administrator access for repository listing and cross-owner PATCH/DELETE. Never rely on displayed names, client-provided profile/role or UI visibility.
- Existing custom-session auth and the `implementation_admin` role behavior must remain unchanged.
- No schema migration, table rebuild, destructive data cleanup, Storage cleanup or log deletion is part of the 3.5.9 beta.
- Keep the release protocol as the authority for validation, deployment, rollback and quota guardrails.
