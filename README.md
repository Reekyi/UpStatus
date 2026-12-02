# UpStatus

## Current 3.6.1-beta.2 candidate checkpoint (2026-12-02)

- Official stable Production is **3.6.0**. Keep project `mvjqunhjxkbfcrxkjtgf`, function `upstatus`, and `release.json` unchanged during beta testing.
- Candidate branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`; beta version `3.6.1-beta.2`; Staging function `upstatus-361-beta1` in project `akbgmmpnnpwcwgcfrltw`.
- Both Supabase projects are in `sa-east-1`. The previous Production userscript forced API calls to Oregon (`us-west-2`); beta.2 aligns Production and Staging Edge Functions with their database region (`sa-east-1`).
- Staging's chat, repositories, profiles, messages and Storage are intentionally separate from Production; they do not synchronize between projects.
- Beta.2 includes a larger, high-contrast favicon count designed for small browser tabs.
- Preserve Staging `upstatus-359-beta1` and Production rollback `upstatus-356-beta1`. No Production deploy before manual acceptance and explicit stable approval.

## AI agent / new-chat onboarding

For every new AI-assisted task, first read `AGENTS.md`, then `docs/UPSTATUS_RELEASE_PROTOCOL.md`. When starting a fresh ChatGPT conversation, paste `docs/UPSTATUS_NEW_CHAT_PROMPT.md` as the first message. Repository files are not automatically loaded into a blank conversation.

## Current release checkpoint (2026-12-02)

- Official stable: **3.5.8**, confirmed in `release.json` and the active Production function `upstatus` v14.
- Stable installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Latest observed master commit: `3b86f4ac199a0da5c08e6ec4644cb3ef49207d69`.
- Accepted rollback reference: Production function `upstatus-356-beta1` v1 ACTIVE, `3.5.6-beta.1`. Preserve it.
- Current candidate: **3.5.9-beta.1**, branch `beta/3.5.9-beta.1-realtime-first-chat-log-budget`, Draft PR #205. The build and deployment target is Staging only: project `akbgmmpnnpwcwgcfrltw`, function `upstatus-359-beta1`, Realtime topic `upstatus-screen-share-staging-live-v1`. Intended installer URL: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-359-beta1/upstatus.user.js`. Latest PR head `32d0b8c5880e9eae9c0edaabaa0520ec3ce11f03` passed GitHub Actions run #2677 (`validate`, success). Staging function is ACTIVE v2, SHA `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`; `/health`, `/api/update-info` and served userscript metadata are verified. Staging Ricardo has a configured password; Lohan/Guilherme need first-time Staging password setup. Manual browser testing remains pending. Never deploy or test a beta in Production. The accidental Production slug is an inert HTTP 410 stub and must not be used.
- Production project: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf` (stable only). Staging project: `UpStatus Staging`, ref `akbgmmpnnpwcwgcfrltw` (beta-only). Both were ACTIVE_HEALTHY at the last check. Important: Staging beta use does not reduce Production's 3.5.8 Log Ingestion; Production reduction starts only after Ricardo approves a stable promotion.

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
