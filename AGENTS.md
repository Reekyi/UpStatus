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

Current verified release checkpoint (2026-11-30): official stable 3.5.3. Beta 3.5.4-beta.5 is deployed as isolated runtime upstatus-354-beta5 v1 ACTIVE, source hash 418926e5c455e6d56100f6b5ca73b216acfbb665bda2150bfb67ca0f60381c69. It includes the UpStatus internal team-chat text repository (button + Shift+X) and a right-click waiting-image removal dialog with an optional checkbox to reset the custom caption to the default. Final GitHub Actions run #2437 passed. Manual browser acceptance is still pending. Keep stable upstatus v8 and all previous beta runtimes untouched.

The release protocol is authoritative for detailed workflow and guardrails.