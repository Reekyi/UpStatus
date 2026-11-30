# UpStatus agent instructions

**Entry point for every AI-assisted UpStatus task.**

Before making changes or answering a project-specific question:
1. Read `docs/UPSTATUS_RELEASE_PROTOCOL.md` completely.
2. Read `docs/UPSTATUS_NEW_CHAT_PROMPT.md` and follow its onboarding steps.
3. Inspect live GitHub and both Supabase projects. Do not rely on this file's version snapshot.
4. Never start implementation before reporting the verified official version, beta version, next beta, latest commit, staging/production health, and quota risk.
5. Never deploy beta to production. Require Ricardo's explicit approval before stable promotion.
6. Follow the Supabase Free-plan quota guardrails in the release protocol. The latest supplied quota snapshot (2026-11-27) showed Log Ingestion at 53% of the 1 GB monthly allowance; this is historical, not a live reading. Avoid verbose/per-request logs and broad log queries.
7. Never claim automatic context loading in a blank ChatGPT chat. The user must paste the new-chat prompt to trigger repository/Supabase inspection.

Current verified release checkpoint (2026-11-30): official stable is 3.5.3. Beta 3.5.4-beta.1 is superseded after the light-theme hidden-control regression remained. Beta 3.5.4-beta.2 is deployed on branch `beta/3.5.4-beta.2-light-theme-hidden-controls` as isolated runtime `upstatus-354-beta2` v1 ACTIVE (hash `5e674440e9650f6c29cd96052f414c1b7e23c33be102c5e2d878069d0ea599aa`); PR #193 remains Draft and manual acceptance is pending. GitHub Actions validation #2408 passed. Official stable `upstatus` v8 and Beta 1 runtime `upstatus-354-beta1` v1 remain untouched.

The release protocol is authoritative for detailed workflow and guardrails.