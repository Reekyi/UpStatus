# UpStatus agent instructions

**Entry point for every AI-assisted UpStatus task.**

Before making changes or answering a project-specific question:
1. Read `docs/UPSTATUS_RELEASE_PROTOCOL.md` completely.
2. Read `docs/UPSTATUS_NEW_CHAT_PROMPT.md` and follow its onboarding steps.
3. Inspect live GitHub and both Supabase projects. Do not rely on this file's version snapshot.
4. Never start implementation before reporting the verified official version, beta version, next beta, latest commit, staging/production health, and quota risk.
5. Never deploy beta code to the official Production `upstatus` function or stable installer. A separate beta function in the Production project is allowed only when Ricardo explicitly authorizes live-team interoperability; require explicit approval before stable promotion.
6. Follow the Supabase Free-plan quota guardrails in the release protocol. The latest supplied quota snapshot (2026-11-27) showed Log Ingestion at 53% of the 1 GB monthly allowance; this is historical, not a live reading. Avoid verbose/per-request logs and broad log queries.
7. Never claim automatic context loading in a blank ChatGPT chat. The user must paste the new-chat prompt to trigger repository/Supabase inspection.

Current verified release checkpoint (2026-11-30): official stable 3.5.3 remains deployed in Production as `upstatus` v8 ACTIVE. Beta 6 remains deployed only in Staging as `upstatus-354-beta6` v1 ACTIVE (hash `bebe708dc012b7c405e8fb7953c3fb52062a23095c0dc22876a3e5fa4c4a6464`). Current candidate source is branch `beta/3.5.4-beta.7-library-toggle-public-links-live-roster`, PR #198 Draft, based on Beta 6 commit `f02fddbf632902c776d66b9bb041f93967415140`. GitHub Actions run #2458 passed on source commit `3ffd3c597e133ab72ae1157ad2d786c773835d38`. Beta 7 fixes the repository Shift+X toggle, link-card alignment, light-theme repository controls/search and public visibility for auto-saved Team-chat links. It is deployed in Production as isolated function `upstatus-354-beta7` v1 ACTIVE, hash `f9aef6c76e90fb742e14514ad2016011850422e7051d863c5aebc9eab7963539`. `/health` and `/api/update-info` both return 3.5.4-beta.7; unauthenticated `/api/me` correctly returns `authenticated:false`. The installer is `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta7/upstatus.user.js`. Live-team data is required because Staging has no profile avatars or real team activity; Beta 5 and Beta 6 status/profile handlers are identical. Beta 7 uses live team data without touching the official `upstatus` function. No Beta 7 migration is planned. The latest historical Log Ingestion snapshot remains 53% from 2026-11-27; current monthly usage could not be read.

The release protocol is authoritative for detailed workflow and guardrails.