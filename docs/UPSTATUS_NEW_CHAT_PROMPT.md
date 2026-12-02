# UpStatus | New Chat Continuity Prompt

Before modifying anything, inspect GitHub and both Supabase projects live. Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md` first. Do not trust stale snapshots or assume files from earlier chats have loaded automatically.

## Verified checkpoint — 2026-12-02

- Official stable: **3.5.8**, empty prerelease, official URL `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Latest observed master commit: `3b86f4ac199a0da5c08e6ec4644cb3ef49207d69`.
- Production function `upstatus`: v14 ACTIVE, backend reports 3.5.8, source hash `2b22830a565aa120b1da806b067360df3b48e9dc8ca84421bd81028fb0705373`.
- Accepted rollback reference `upstatus-356-beta1`: v1 ACTIVE, version 3.5.6-beta.1, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Preserve it.
- Current candidate: **3.5.9-beta.1**, branch `beta/3.5.9-beta.1-realtime-first-chat-log-budget`, Draft PR #205. Dedicated Production-project function `upstatus-359-beta1` is deployed ACTIVE v1, SHA `7074ddd978990550ea2c919f79db98e385f8017205388e3a4fdd32ec970de663`. `/health` and `/api/update-info` report `3.5.9-beta.1`; GitHub Actions validation passed for the beta code; latest branch validation run #2625 succeeded after documentation-only updates. Supabase Preview was skipped. Manual browser acceptance remains pending. Install URL: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-359-beta1/upstatus.user.js`. Candidate shares existing Production DB, Storage and the already established Realtime channel so all three team members can test together. It has a separate userscript namespace and storage prefix. Never overwrite official `upstatus`.
- Production project: `mvjqunhjxkbfcrxkjtgf`, `upstatus-normal`, region `sa-east-1`, ACTIVE_HEALTHY.
- Staging project: `akbgmmpnnpwcwgcfrltw`, `UpStatus Staging`, region `sa-east-1`, ACTIVE_HEALTHY. Do not mistake Staging data for the live team's data.

## 3.5.9 must deliver two outcomes

1. **Near-instant team chat:** the existing `upstatus_messages_broadcast` DB trigger already publishes inserted/updated/deleted messages as `db_change` on the existing Realtime topic. Use that as the primary delivery path. Remove the unconditional 3-second `loadChat()` poll. On Realtime reconnect, perform a full catch-up fetch and recover unread/remote queue state. Use a 15-second polling fallback only while Realtime is disconnected. Reconcile optimistic sends safely so a DB Realtime event arriving before the HTTP response cannot create duplicate messages. Cap client cache at the newest 1,000 persisted messages while retaining pending uploads/optimistic messages.
2. **Keep future Log Ingestion inside quota:** dashboard snapshot for the current billing cycle on 2026-12-02 was 1.52 GB / 1 GB (152%), Egress 2.57 / 5 GB, Database 45 / 500 MB, Storage 0 / 1 GB, Log Query 1.62 / 100 GB. A 24-hour log analysis found about 291.7k records. The heaviest sources correlated with 3-second chat polling: GET `upstatus_typing` 30,049; GET `upstatus_profiles` 29,774; GET `messages` 29,750; GET `chat_reads` 29,734; HEAD `messages` 29,595; GET `upstatus_state` 20,225; users PATCH 18,467. Fast chat route calls also generated about 31.7k Function Edge logs; `/api/remote-status` about 16.1k. Preserve the existing status/heartbeat cadence; stop repeated chat and remote-status polls while Realtime is healthy.

Current code in the candidate uses chat/remote polling as a 15-second fallback only when disconnected, Realtime typing broadcasts on the same topic plus a slower DB reconciliation for stable-version compatibility, and a bounded local cache. The candidate must add no new Realtime topic/subscription, DB table, migration, or verbose request logging.

## Quota and log cleanup rules

- Log Ingestion is metered during the current billing cycle. The user dashboard indicates the cycle resets on its billing boundary; do not assume it is the first calendar day.
- Deleting historical Supabase logs does not reverse the ingestion GB already metered. Do not claim that a log purge resets the meter, and do not delete application data to try to reduce ingestion.
- Optimize future request/log volume and verify the meter after normal beta use. Never claim usage is back within quota without checking the live dashboard.
- Do not run production cleanup or schema mutations as part of 3.5.9. Preserve chat history, read records, sessions, users, Storage objects and status history.

## Security and release protocol

- UpStatus uses its own token hash/session lookup in `public.upstatus_sessions` and server-side identity resolution in `public.users`; it is not Supabase Auth.
- Ricardo's repository admin permission is a separate DB-backed permission, canonical Production `public.users.id=2`, with a CHECK constraint. Do not conflate it with `implementation_admin`.
- Keep `release.json` at stable 3.5.8 until Ricardo explicitly approves a promotion after browser testing.
- Validate the candidate branch; deploy only to the new isolated function slug `upstatus-359-beta1` within the existing Production project if CI passes. Never deploy to official `upstatus`.
- Verify `/health`, `/api/update-info`, served userscript version/namespace/updater URL, deployment hash, chat send/reception between Ricardo/Lohan/Guilherme, Realtime disconnect/reconnect catch-up, unread counts, attachments, typing, remote status commands and presence.
- Record quota impact across Database, Egress, File Storage, Log Ingestion and Log Query. No destructive data cleanup, log deletion, paid upgrade, project creation or schema change without explicit authorization.
- Do not call the beta stable or accepted until Ricardo performs manual tests and explicitly approves.

Continue from the branch and live runtime state, not from the text of previous conversations. Implement and test the actual code; report any tool limitation honestly.
