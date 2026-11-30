# UpStatus

## AI agent / new-chat onboarding

For every new AI-assisted task, first read [`AGENTS.md`](AGENTS.md), then [`docs/UPSTATUS_RELEASE_PROTOCOL.md`](docs/UPSTATUS_RELEASE_PROTOCOL.md). When starting a fresh ChatGPT conversation, paste [`docs/UPSTATUS_NEW_CHAT_PROMPT.md`](docs/UPSTATUS_NEW_CHAT_PROMPT.md) as the first message. The prompt requires live GitHub and Supabase inspection before work begins. Repository files cannot automatically force a blank ChatGPT conversation to load them.

## Current release checkpoint

- Official stable release: **3.5.3**. Production runtime `upstatus` v8 remains ACTIVE and unchanged.
- Current candidate: **3.5.4-beta.6**, branch `beta/3.5.4-beta.6-library-polish-auto-links`, PR #197 Draft. GitHub Actions #2451 passed.
- Beta 6 is deployed only to the existing Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-354-beta6` v1 ACTIVE; source hash `bebe708dc012b7c405e8fb7953c3fb52062a23095c0dc22876a3e5fa4c4a6464`.
- Staging-only migration `20261130192944 create_upstatus_saved_items_beta6_staging` created `public.upstatus_saved_items` with RLS; no Production migration or beta deployment.
- Changes: repository follows light/dark theme, Shift+X works globally on authenticated UpStatus pages, sent text-chat links are auto-saved in one batch (up to five), and cards show favicon + resolved/fallback title + compact URL. Automatic items remain private by default.
- Installer for testing: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-354-beta6/upstatus.user.js`.
- Manual browser acceptance by Ricardo remains pending. Do not merge/promote stable 3.5.3 without explicit approval.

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
