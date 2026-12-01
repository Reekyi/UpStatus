# UpStatus

## AI agent / new-chat onboarding

For every new AI-assisted task, first read [`AGENTS.md`](AGENTS.md), then [`docs/UPSTATUS_RELEASE_PROTOCOL.md`](docs/UPSTATUS_RELEASE_PROTOCOL.md). When starting a fresh ChatGPT conversation, paste [`docs/UPSTATUS_NEW_CHAT_PROMPT.md`](docs/UPSTATUS_NEW_CHAT_PROMPT.md) as the first message. The prompt requires live GitHub and Supabase inspection before work begins. Repository files cannot automatically force a blank ChatGPT conversation to load them.

## Current release checkpoint

- Official stable remains **3.5.5**. New in-progress candidate: **3.5.6-beta.1**, branch `beta/3.5.6-beta.1-background-session-guard`; runtime is deployed as isolated `upstatus-356-beta1` v1 ACTIVE in the existing Production project (hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`). Keep stable `upstatus` v10 untouched.
- Candidate adds a Worker-based authenticated UpStatus heartbeat and resume recovery to improve remote queue delivery from background tabs. It cannot guarantee Sale Smartly's own websocket/presence if Chrome freezes the page or the device sleeps; runtime health and installer metadata are verified; manual browser testing is still required before promotion.
- The aggregate `/api/status` request ceiling remains the previous maximum of 12/minute/client (six 10-second UI refreshes plus six 10-second Worker heartbeats); the pre-existing 5-second remote-command poll is unchanged. Beta status confirmations preserve teammates' stable version telemetry.


- Stable manifest version is 3.5.5 with an empty prerelease suffix. Production function `upstatus` is ACTIVE at deployment v10; `/health` and `/api/update-info` both confirm 3.5.5.

- Stable manifest version is 3.5.5 with an empty prerelease suffix. Production function target is `upstatus` in `mvjqunhjxkbfcrxkjtgf`.


- Current official release: **3.5.5** (promoted after Ricardo's manual acceptance of Beta 3.5.5-beta.2 on 2026-12-01).
- Accepted source candidate: `3.5.5-beta.2`; stable promotion PR #201 merged as `bab6d536758975935346f34357fa4080887a7bd4`. The dedicated `upstatus-355-beta2` runtime remains available for comparison.
- Official installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`. Stable behavior includes live-team data, protected client-version telemetry, native toolbar alignment, cache-first repository opening, profile-photo upload fix and 17:55 weekday cutoff.
- Preserves Beta1's profile upload and 17:55 corrections. Beta1 Staging branch/runtime is superseded because it was data-isolated and could not interoperate with stable teammates.

- Historical baseline before 3.5.5: **3.5.4**, with an empty `preRelease` value. The production installer remains `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Beta 3.5.4-beta.7 was manually tested and explicitly accepted by Ricardo for promotion. PR #198 is the stable-promotion change set.
- Stable behavior includes the shared text/link repository, chat-origin-aware public/private link saving, Shift+X toggle, link-preview alignment, light-theme repository controls/search, and live team status/profile integration.
- The isolated `upstatus-354-beta7` deployment remains available as a test/reference function and is not the official installer.
- The existing `public.upstatus_saved_items` table is already present in Production and Staging with the expected columns and RLS. No new schema migration is required for this promotion.
- Official Production runtime: upstatus deployment v9 ACTIVE, verify_jwt=false, source hash 8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609. Live /health, /api/update-info, /api/members, unauthenticated /api/me, and the served installer header were verified for 3.5.4.
- Stable installer: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js
- PR #198 was merged as 588de5dfb9317500877a656355452abbef0fa7d0; GitHub Actions master validation #2479 passed. The separate Beta 7 v2 runtime remains available for comparison but is not the official update route.
- The next independent beta target is 3.5.5-beta.1; no newer beta candidate has been started.
- Current quota telemetry is unavailable from the connected tools. The last historical snapshot (2026-11-27) showed Log Ingestion at 0.53/1 GB (53%); this is not a live measurement.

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
