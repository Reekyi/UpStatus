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

Current verified release checkpoint (2026-11-30): official stable 3.5.3 remains deployed in Production as `upstatus` v8 ACTIVE. Candidate 3.5.4-beta.6 is deployed only in existing Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-354-beta6` v1 ACTIVE, source hash `bebe708dc012b7c405e8fb7953c3fb52062a23095c0dc22876a3e5fa4c4a6464`. Staging-only migration `20261130192944 create_upstatus_saved_items_beta6_staging` created the isolated library table; Production was not migrated. Beta6 includes repository dark/light theme, global Shift+X, batched auto-save of sent links and improved title/favicon/minimal link cards. GitHub Actions #2451 passed. Manual browser acceptance is pending. Do not promote to stable without Ricardo's explicit approval. The latest historical Log Ingestion snapshot remains 53% from 2026-11-27; current monthly ingestion could not be read.

The release protocol is authoritative for detailed workflow and guardrails.