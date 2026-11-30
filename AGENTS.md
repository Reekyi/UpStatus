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

Current verified release checkpoint (2026-11-30): official stable 3.5.3. Current candidate is 3.5.4-beta.5 on branch beta/3.5.4-beta.5-team-chat-repository. It adds the text/link repository to the UpStatus internal team chat (button + Shift+X) and a checkbox in the waiting-art removal dialog to optionally reset the custom caption to its default. GitHub validation is pending after the latest changes. Candidate runtime upstatus-354-beta5 is not deployed yet. Keep production stable upstatus v8 and all previous beta runtimes untouched.

The release protocol is authoritative for detailed workflow and guardrails.