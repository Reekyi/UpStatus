# UpStatus

## AI agent / new-chat onboarding

For every new AI-assisted task, first read [`AGENTS.md`](AGENTS.md), then [`docs/UPSTATUS_RELEASE_PROTOCOL.md`](docs/UPSTATUS_RELEASE_PROTOCOL.md). When starting a fresh ChatGPT conversation, paste [`docs/UPSTATUS_NEW_CHAT_PROMPT.md`](docs/UPSTATUS_NEW_CHAT_PROMPT.md) as the first message. The prompt requires live GitHub and Supabase inspection before work begins. Repository files cannot automatically force a blank ChatGPT conversation to load them.

## Current release checkpoint

- Official stable release: **3.5.3**. Production runtime `upstatus` v8 remains ACTIVE and unchanged.
- Beta 6 remains deployed only in Staging as `upstatus-354-beta6` v1 ACTIVE, source hash `bebe708dc012b7c405e8fb7953c3fb52062a23095c0dc22876a3e5fa4c4a6464`.
- Current candidate source: **3.5.4-beta.7**, branch `beta/3.5.4-beta.7-library-toggle-public-links-live-roster`, PR #198 Draft, created from Beta 6 commit `f02fddbf632902c776d66b9bb041f93967415140`. GitHub Actions #2458 passed on commit `3ffd3c597e133ab72ae1157ad2d786c773835d38`.
- Beta 7 changes: Shift+X opens/closes the repository, link previews align with card content, and the trigger/search controls use explicit light-theme colors. Links sent in the internal UpStatus Team chat are public; links captured in native Sale Smartly customer conversations stay personal. An existing automatic personal link is promoted only when its URL is deliberately shared in the Team chat.
- Root cause of missing team avatars/status in Beta 6: the beta used the intentionally isolated Staging project. Staging contains no profile-avatar rows; Beta 5 used a dedicated function in the Production project. Beta 7 preserves the existing, unchanged status/profile code and is deployed as isolated function `upstatus-354-beta7` in Production.
- **Beta 7 runtime:** deployment v2 ACTIVE, hash `9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a`. GitHub Actions #2470 passed on code commit `39876ef2e0c0bd6fce36e5d156d3e2e198fa5af8`. `/health` and `/api/update-info` confirm 3.5.4-beta.7; unauthenticated `/api/me` correctly returns `authenticated:false`; the public installer header was checked. Installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta7/upstatus.user.js`.
- This is a separate function sharing the existing live DB and Realtime services. The official stable `upstatus` v8 (3.5.3) remains unchanged. Beta 6 Staging also remains active and unchanged.
- No Beta 7 database migration was run. Production `upstatus_saved_items` already exists with RLS enabled; anon/authenticated SELECT are false and service_role SELECT is true. Production currently has 3 team profile rows with avatars.
- Current quota usage could not be read. The latest historical Log Ingestion snapshot is 53% from 2026-11-27; do not treat it as live telemetry.

## Supabase environments

- Production: `upstatus-normal`, project ref `mvjqunhjxkbfcrxkjtgf`.
- Staging: `UpStatus Staging`, project ref `akbgmmpnnpwcwgcfrltw`.
- Do not create projects or database branches without explicit cost review and user authorization.

## Free-plan quota guardrails

The latest user-provided 2026-11-27 pre-deploy screenshot showed Log Ingestion at **0.53/1 GB (53%)** (previous same-day screenshot: 0.45/1 GB, 45%). This is a snapshot, not live telemetry. Read the quota-protection section in the release protocol before changes. No verbose per-request logs, unnecessary polling, broad log dumps, or unbounded queries. At 70% freeze nonessential growth; at 80% stop beta deploys until mitigated; at 90% hard stop changes that can increase usage. Never knowingly exceed a Free-plan limit.

## Release model

GitHub is the source of truth for code and release history. Supabase is the runtime. Tampermonkey consumes the generated userscript.

- `master`: stable/production line.
- Confirm the current integration and TEST branch/workflow configuration before use; do not assume stale documentation is correct.
- Production deployment is manual and requires explicit user approval. Ricardo approved 3.5.3; keep the workflow guard pinned to that exact stable version.
- New work normally starts as a beta in the existing Staging Supabase project. When Ricardo explicitly requests live-team interoperability, use a new dedicated function slug (Beta 2: `upstatus-351-test`) inside the production project while leaving official `upstatus` and the existing Beta 5 `upstatus-test` untouched.

## Versioning

Edit only `release.json` as the version source, following the build scripts' conventions. Stable versions use `MAJOR.MINOR.PATCH`; beta versions use `MAJOR.MINOR.PATCH-beta.N`. For the next release target, derive the next beta number from the current stable version and live GitHub branches/tags/manifests. Never reuse a rejected beta number.

## Local verification

Inspect `package.json` for actual scripts. The repository validation script is `node scripts/validate.mjs`; it builds artifacts and runs syntax and regression checks.

## Release flow

Plan → isolated beta branch → build → validation/regression tests → quota review → beta deployment in the approved integration mode → Ricardo's manual test → explicit approval → stable promotion → production validation.

Never deploy beta code to the official `upstatus` function or stable userscript URL. A separate `upstatus-test` function in the production project is allowed only with Ricardo's explicit live-integration authorization.

## 3.5.0 release record (2026-11-27)

- Official GitHub merge commit: `a9019ada2ab4dae05540520eda04211b38a301c7` (PR #184).
- Official Supabase function: `upstatus`, deployment version 6, ACTIVE, source hash `d4127ecf63de3e26901d4d4b306f03da38114605dfac1ef4ca2505b6e39240b9`.
- Official health endpoint returned `3.5.0`; served userscript header reports `@version 3.5.0`, namespace `upseller`.
- Separate test function `upstatus-test` remains ACTIVE at deployment version 4 / `3.5.0-beta.5`, source hash `71c0446cfb0608b831088f8782f883198758561f809c496e82f0ed7c77f798b7`.
- Ricardo confirmed own status change and remote status change in Guilherme's Sale Smartly session without F5. Transient UpStatus and chat error notices now fade/slide away after 3 seconds. The persistent connection-state indicator intentionally remains visible.
- The 2026-11-27 pre-deploy quota screenshot showed Log Ingestion at 0.53/1 GB (53%). This is historical snapshot data, not a post-deploy live reading.
