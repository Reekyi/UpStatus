# UpStatus

## AI agent / new-chat onboarding

For every new AI-assisted task, first read `AGENTS.md`, then `docs/UPSTATUS_RELEASE_PROTOCOL.md`. When starting a fresh ChatGPT conversation, paste `docs/UPSTATUS_NEW_CHAT_PROMPT.md` as the first message. Repository files are not automatically loaded into a blank conversation.

## Current release checkpoint (2026-12-02)

- Official stable: **3.5.8**, confirmed in `release.json` and the active Production function `upstatus` v14.
- Stable installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Latest observed master commit: `3b86f4ac199a0da5c08e6ec4644cb3ef49207d69`.
- Accepted rollback reference: Production function `upstatus-356-beta1` v1 ACTIVE, `3.5.6-beta.1`. Preserve it.
- Current candidate: **3.5.9-beta.1**, branch `beta/3.5.9-beta.1-realtime-first-chat-log-budget`, Draft PR #205. Dedicated team-test function `upstatus-359-beta1` is deployed ACTIVE v1 in the existing Production project (SHA `7074ddd978990550ea2c919f79db98e385f8017205388e3a4fdd32ec970de663`). Runtime `/health` and `/api/update-info` both return `3.5.9-beta.1`; GitHub Actions validation passed for the beta code and the latest documentation-only updates. Manual browser testing by the team is still pending. Install URL: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-359-beta1/upstatus.user.js`. The beta shares the live team's existing database and Realtime topic for cross-version testing; it must never overwrite official `upstatus`.
- Production project: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf`. Staging project: `UpStatus Staging`, ref `akbgmmpnnpwcwgcfrltw`. Both were ACTIVE_HEALTHY at the last check.

## 3.5.9 objectives

1. Make team-chat delivery Realtime-first. The existing database trigger already broadcasts committed message changes through the current Realtime channel. Remove constant chat polling while connected; retain a 15-second safety poll only while disconnected, then recover missed messages on reconnect/focus.
2. Reduce avoidable backend requests and future Log Ingestion. Stop unconditional five-second remote-command polling while Realtime is connected. Preserve an offline fallback and all existing status/heartbeat behavior.
3. Bound browser memory to the newest 1,000 persisted chat messages while retaining optimistic messages and pending uploads. Do not truncate or delete server-side chat history.
4. Reuse the existing Realtime topic and database schema. No new project, database table, migration, or log-deletion step is required.

## Supabase quota snapshot (2026-12-02)

Production dashboard, current billing cycle:
- Log Ingestion: **1.52 GB / 1 GB (152%)**.
- Egress: 2.57 GB / 5 GB.
- Database: 45 MB / 500 MB.
- File Storage: 0 / 1 GB.
- Log Query: 1.62 GB / 100 GB.

The last 24-hour log analysis traced a major share of the repeated records to 3-second chat polling and five repeated database queries inside each fast chat response. Removing old log history cannot reverse bytes already ingested. The fix must reduce future log generation; verify the dashboard again after normal beta use. Do not claim the quota is back under limit until a live dashboard check confirms it.

## Supabase environments

- Production: `upstatus-normal`, `mvjqunhjxkbfcrxkjtgf`.
- Staging: `UpStatus Staging`, `akbgmmpnnpwcwgcfrltw`.
- Do not create paid upgrades, projects, branches, schema changes or additional Realtime topics without explicit approval.
