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

Current verified release checkpoint (2026-11-30): official stable 3.5.3. Ricardo accepted the Beta2 light-theme visual fix; agenda restoration at 17h remains pending manual browser confirmation. Current development hotfix is 3.5.4-beta.4 on branch beta/3.5.4-beta.4-library-button-fix, derived from Beta3. Beta3 remains preserved. Beta3 corrects the Aulão busy reason to Em aula aberta and adds a text/link repository in the native Sale Smartly customer chat. The secured table public.upstatus_saved_items has been created in production with RLS enabled and service_role-only grants. Beta3 runtime upstatus-354-beta3 v1 is ACTIVE (hash fd6174adf2f1cefa2b8810205ba412099af33957af488fe4a828a755da291945), PR #194 remains Draft, and GitHub Actions validation #2415 passed. Manual browser validation remains pending. Keep stable upstatus v8, Beta2 upstatus-354-beta2 v2 and Beta1 untouched.

The release protocol is authoritative for detailed workflow and guardrails.