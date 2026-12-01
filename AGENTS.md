# UpStatus agent instructions

**Entry point for every AI-assisted UpStatus task.**

Before making changes or answering a project-specific question:
1. Read `docs/UPSTATUS_RELEASE_PROTOCOL.md` completely.
2. Read `docs/UPSTATUS_NEW_CHAT_PROMPT.md` and follow its onboarding steps.
3. Inspect live GitHub and both Supabase projects. Do not rely on this file's version snapshot.
4. Never start implementation before reporting the verified official version, beta version, next beta, latest commit, staging/production health, and quota risk.
5. Never deploy an unapproved beta to the official Production `upstatus` function or stable installer. A separate beta function in the Production project is allowed only when Ricardo explicitly authorizes live-team interoperability; require explicit approval before stable promotion. Ricardo's manually accepted beta may be promoted only after the release checklist and backend authorization tests pass.
6. Follow the Supabase Free-plan quota guardrails in the release protocol. The latest supplied quota snapshot (2026-11-27) showed Log Ingestion at 53% of the 1 GB monthly allowance; this is historical, not a live reading. Avoid verbose/per-request logs and broad log queries.
7. Never claim automatic context loading in a blank ChatGPT chat. The user must paste the new-chat prompt to trigger repository/Supabase inspection.

Historical release checkpoint (superseded): official stable 3.5.4 is deployed in Production as upstatus v9 ACTIVE, verify_jwt=false, source hash 8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609. Official installer: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js. Live /health and /api/update-info return 3.5.4; /api/members returns only Ricardo, Lohan and Guilherme; unauthenticated /api/me correctly returns authenticated:false; served userscript header confirms @version 3.5.4, namespace upseller and the official updater URL. PR #198 merged into master as 588de5dfb9317500877a656355452abbef0fa7d0; GitHub Actions master validation run #2479 passed. Beta 3.5.4-beta.7 remains deployed only as a separate comparison/reference function upstatus-354-beta7 v2 ACTIVE, hash 9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a, namespace upseller-test; it is not the official installation/update channel. Beta 6 upstatus-354-beta6 v1 remains in Staging, unchanged. The next independent beta cycle after stable 3.5.4 is 3.5.5-beta.1. No schema migration was run during stable promotion; the existing upstatus_saved_items table is present in both databases with RLS. Current Supabase quota telemetry could not be read; the last historical Log Ingestion snapshot remains 53% on 2026-11-27.

The release protocol is authoritative for detailed workflow and guardrails.

## 3.5.5 candidate checkpoint
- Candidate: `3.5.5-beta.1`, branch `beta/3.5.5-beta.1-profile-upload-chat-button-endday`; target only the new `upstatus-355-beta1` function in existing Staging.
- Scope: profile signed-upload endpoint contract, native Sale Smartly repository toolbar geometry, weekday end-of-day at 17:55 Sao Paulo time.
- Do not modify Production `upstatus`, its official installer, Production data/buckets, or existing Production beta functions in this cycle.
- Monthly Supabase Free quota telemetry is not available through the connector; historical readings must not be treated as current.

## 3.5.5-beta.1 deployment checkpoint
- Candidate function `upstatus-355-beta1` is deployed as Staging deployment v1 ACTIVE (`verify_jwt=false`), source hash `eea6996254ae87ab91a1096836708fa95ec58ccbe6c6e1b2d13e023f522adccd`.
- Runtime health/update-info and served installer metadata confirm 3.5.5-beta.1. GitHub Actions PR validation #2487 passed; PR #199 remains Draft.
- Ricardo's manual browser acceptance is pending. Production stable `upstatus` v9 and its source hash remain unchanged.

## 3.5.5-beta.2 candidate checkpoint (2026-12-01)
- Current candidate: `3.5.5-beta.2`, branch `beta/3.5.5-beta.2-instant-library-toolbar-and-staging-sync`, PR #200 Draft. Validate run #2491 passed for commit `85346dabfaf7963331401e2f044e99d2f3ab29c4`.
- Ricardo's request to reconnect the beta with stable teammates is treated as explicit authorization for a dedicated live-data beta function in Production. Runtime slug: `upstatus-355-beta2`, Production project `mvjqunhjxkbfcrxkjtgf` only. Do not deploy/modify the official `upstatus` slug or installer.
- Beta prerelease heartbeats may update `client_seen_at` but must not overwrite stable `client_version`. Beta displays its own version locally.
- Beta2 scope: dynamically match native Sale Smartly toolbar control geometry, instant local cached repository and background refresh, live team users/status/avatars/repository, keep profile-photo signed upload fix and 17:55 end-of-day.
- Beta1 (`upstatus-355-beta1` in Staging, PR #199) is superseded because it isolated the team data. Keep it for audit/rollback; do not repurpose its beta version.
- No migration, deletion, bucket policy/settings change, additional polling loop, new Realtime subscription, or explicit logging. Monthly Free-plan quota telemetry remains unavailable; historical 2026-11-27 Log Ingestion 53% is not current.
- Beta2 `upstatus-355-beta2` v1 is deployed and ACTIVE in the Production project only under its isolated slug. Runtime health/update-info/members/me and installer metadata were verified. Official stable `upstatus` remains v9 with unchanged source hash. Manual browser acceptance remains pending; stable promotion requires Ricardo's explicit approval.


## 3.5.5 stable promotion approval (2026-12-01)
- Ricardo manually tested Beta 3.5.5-beta.2 and explicitly approved promoting it to official stable 3.5.5.
- Promotion source: Beta2 branch beta/3.5.5-beta.2-instant-library-toolbar-and-staging-sync, PR #200, head 8c563ee92e57f90ad643f5097d4cbf41fdffd9ad; final head validation run ID 46666172589 completed successfully.
- Stable release preparation branch: release/3.5.5-stable-promotion; official Production target is project mvjqunhjxkbfcrxkjtgf, function slug upstatus only. Keep isolated upstatus-355-beta2 as a separate comparison runtime.
- Stable manifest must be 3.5.5 with empty preRelease and the official installer URL. Production workflow guard must permit only 3.5.5.
- No database migration/deletion, storage policy change, extra polling, new Realtime subscription or explicit high-volume logs are part of this promotion.
- Supabase monthly Free usage cannot be verified in connected tools; 2026-11-27 Log Ingestion 53% is historical only. Production DB measured 22,279,859 bytes; RLS remains enabled on relevant profile/library/member tables.
- Deployment is not complete until the official function runtime and served installer both confirm 3.5.5. Append actual deployment version/hash only after confirmation.

## 3.5.5 stable deployment confirmed (2026-12-01)
- Official release: 3.5.5, Production project mvjqunhjxkbfcrxkjtgf, official function upstatus deployment v10 ACTIVE, verify_jwt=false.
- Runtime source hash: 1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f.
- Runtime health endpoint and /api/update-info both returned 3.5.5. The served userscript is generated from master release.json and includes the official upseller namespace and updater route.
- Source stable promotion PR #201 merged as bab6d536758975935346f34357fa4080887a7bd4. Master post-merge validation run #2502 succeeded.
- Supabase Staging remains ACTIVE_HEALTHY and unchanged. Production beta function upstatus-355-beta2 remains ACTIVE separately for reference/rollback; do not use as official updater.
- No schema migration, table modification, data deletion, Storage policy change or new Realtime subscription was performed during promotion.
- Quota telemetry is not available through the connected tools. Historical Log Ingestion 53% on 2026-11-27 is not a current measurement.


## 3.5.6-beta.1 candidate (2026-12-01)
- Branch: `beta/3.5.6-beta.1-background-session-guard`; isolated runtime target: `upstatus-356-beta1` in existing Production project `mvjqunhjxkbfcrxkjtgf`. Do not modify stable `upstatus` or existing `upstatus-355-beta2`.
- Scope: authenticated UpStatus heartbeat moved to a dedicated Web Worker using the existing 10-second request cadence; UI refresh is reduced from 5s to 10s so total heartbeat/read cadence remains flat; connected status tolerates up to 90 seconds of background scheduling delay; resume recovery reconnects Realtime, polls pending remote queue commands, rebinds the local Sale Smartly status watcher, and reconciles agenda state.
- Native Sale Smartly identity matching normalizes case/accents and waits up to 3.5 seconds for Pinia hydration. Matching identity remains mandatory.
- Sender waits up to 180 seconds for a remote result so a backgrounded target may resume and acknowledge a queued change.
- Hardening review: `/api/status` team `connected` flags use the same 90-second `PRESENCE_TTL_MS`; beta status POST confirmations update `client_seen_at` but preserve stable `client_version`; sender result polling has a 180-second deadline even on transient request failures.
- Cadence accounting: the prior 5-second full status refresh made up to 12 `/api/status` requests/min/client. The candidate splits this into six 10-second UI refreshes plus six 10-second Worker heartbeats, still up to 12 combined requests/min/client. The existing 5-second `/api/remote-status` command poll is separate and unchanged.
- No schema/migration, deletion, Storage write, new Realtime topic/subscription, extra project, or new logging. Heartbeat updates only the authenticated user's existing `client_seen_at`.
- A Worker may also be frozen when Chrome freezes a page or device sleeps. This does not spoof Sale Smartly presence and cannot guarantee its proprietary websocket remains connected; manual browser test is required.
- Supabase monthly Free usage is unavailable; 2026-11-27 Log Ingestion 53% is historical. Beta only, not promoted.

### Runtime deployment verified — 3.5.6-beta.1 (2026-12-01)
- Dedicated Production function `upstatus-356-beta1` deployment v1 is ACTIVE (`verify_jwt=false`), source hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. No existing function with this slug was replaced.
- Candidate `/health` and `/api/update-info` return `3.5.6-beta.1`; `/api/members` lists only Guilherme, Lohan and Ricardo; unauthenticated `/api/me` returns `authenticated:false`.
- Served installer metadata verified: `@version 3.5.6-beta.1`, namespace `upseller-test`, updater points to `upstatus-356-beta1`. Deployed function source and its embedded userscript were compared against the rendered source from the branch templates and matched exactly.
- Post-deploy stable checks: official `upstatus` v10 hash remains `1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f`; official `/health` and `/api/update-info` still return 3.5.5. Existing `upstatus-355-beta2` v1 hash remains `b5920c5fe99aef4bc52c39de75fbd5942603e19de7877626504b45c2af81839a`.
- Latest branch head at deployment: `9aa3129108ad96d927b7038778a060c6f92c28bc`; PR #202 validation run `46735940260` and push validation run `46735925029` both succeeded.
- Manual browser acceptance by Ricardo, Lohan and Guilherme remains pending. Do not merge or promote to stable until Ricardo explicitly approves after testing.
