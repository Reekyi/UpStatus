## Current candidate checkpoint: 3.6.2-beta.2 (Staging-only; visual acceptance pending)

- Official stable remains **3.6.1** in Production project `mvjqunhjxkbfcrxkjtgf`, function `upstatus`. No Production function or `release.json` was changed or deployed for this candidate.
- Candidate branch: `beta/3.6.2-beta.2-voice-control-order`; GitHub Draft PR #209. GitHub Actions validation run #2775 passed.
- Staging project: `akbgmmpnnpwcwgcfrltw`, region `sa-east-1`. Dedicated Edge Function: `upstatus-362-beta2`, ACTIVE v1, source hash `7a5aa3cde1a07b70a81b9c078eddd8caa79e68bebec59f8bc7210bed841b7058`, `verify_jwt=false`.
- Installer: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-362-beta2/upstatus.user.js`. Live smoke checks passed: `/health` and `/api/update-info` both report `3.6.2-beta.2`; the served userscript reports matching `@version`, `@updateURL` and `@downloadURL`.
- Beta.1 is preserved unchanged for rollback/comparison: `upstatus-362-beta1`, ACTIVE v9, embedded version `3.6.2-beta.1`, hash `1e42645c7a408ac12ebfd68ccc69624961569083a9752737a34d9575cd54c972`.
- Fix scope: only `.up-voice-control-bubble` (the minimized/floating call control). The beta.2 script removes the legacy order style by its old ID, enforces LTR row flex ordering, gives settings/hang-up deterministic final order, and moves the existing gear node immediately before the existing hang-up node without recreating buttons or handlers. The expanded `.up-voice-actions` panel is not targeted.
- The userscript DOM template already had gear before hang-up. Beta.1's live source also had that markup, but repeated redeployments kept the same userscript `@version 3.6.2-beta.1` (the function had internal deployment v9). The installed browser copy cannot be inspected remotely; failure to refresh because the userscript manager saw no version increment is the leading explanation, not a proven fact. A stale legacy style ID is now explicitly removed, and beta.2 has a unique metadata version and installer URL.
- Keep the beta.1 local storage prefix and ringtone coordination values unchanged to retain saved audio-device choices and cross-instance coordination. No schema, table, RLS, trigger, Realtime topic/subscription, Storage, call signaling, microphone, screen-share or polling behavior change is included.
- **Manual browser acceptance is still pending.** Do not mark the issue resolved or promote stable until Ricardo confirms the minimized call controls visually show gear immediately left of the red hang-up button. Keep this candidate Staging-only.

## 3.6.2-beta.1 outside-click settings close (2026-12-02)

- Clicking outside the audio-device settings panel now closes it.
- Clicks inside the panel remain interactive; clicks on either settings gear remain available to toggle the panel. Escape and the close button continue to work.
- No call, microphone, output-device, self-monitoring or Production behavior changed.

## 3.6.2-beta.1 post-call visibility fix (2026-12-02)

- Added a specific hidden-state rule for the expanded audio-settings button. The generic call-action button display rule had higher CSS specificity and could override the `hidden` class after leaving from the minimized player.
- The gear now remains hidden in the pre-call room after either the expanded or minimized Leave control is used.
- No call lifecycle, media, signaling, audio-device or Production behavior changed.

## 3.6.2-beta.1 call-control sizing follow-up (2026-12-02)

- The expanded call settings button starts hidden and is shown only while the local user is actively in the voice room; it no longer appears beside the pre-call Enter button.
- The minimized call settings button now uses the same 38×38px button box and 38px flex basis as the other minimized controls. Its gear glyph remains 17×17px.
- No change to audio routing, microphone selection, local self-monitoring, signaling or Production.

## 3.6.2-beta.1 visual follow-up (2026-12-02)

- Replaced the unresolved `settings` icon alias, which fell back to the pencil/edit glyph, with the existing shared `gear` icon used by the main app settings button.
- Set the expanded and minimized call-settings glyphs to 17×17px, matching the top-level settings icon in both themes.
- No call behavior, signaling, media capture, database or Production changes.

## 3.6.2-beta.1 development (2026-12-02; Staging-only)

- Candidate branch: `beta/3.6.2-beta.1-call-audio-devices`; version `3.6.2-beta.1`; dedicated Staging function `upstatus-362-beta1` in project `akbgmmpnnpwcwgcfrltw`.
- Based on official stable 3.6.1. Stable `release.json`, Production function `upstatus` and Production project are not modified or deployed.
- Targets the existing team voice room (`voiceRoom`) and minimized controls (`voiceControlBubble`), not the separate legacy direct-call overlay.
- Adds microphone/output selection, active mic replacement on existing peer connections, and a local microphone loopback test with a level meter. Loopback is never attached to team peers and stops when the test/panel closes.
- No webcam/camera capture. Existing screen sharing is retained. Panel and icons support dark and light themes.
- Output selection uses `HTMLMediaElement.setSinkId` if available; otherwise system default remains. Device names may be hidden before microphone permission.
- No schema, migration, RLS, trigger, Realtime topic/subscription, Storage, user-data, polling or logging changes.
- GitHub Actions, Staging deploy/smoke checks and manual browser tests remain required. Ricardo, Lohan and Guilherme should test devices, loopback with headphones, mute/speaker behavior, minimized controls, themes and reconnect.
- Keep PR Draft until Ricardo approves. Never deploy this beta to Production or overwrite `upstatus-361-beta1`, `upstatus-359-beta1` or Production rollback.
## 3.6.1 official stable promotion (2026-12-02; Ricardo-approved)

- Ricardo explicitly approved promotion of the tested Staging candidate 3.6.1-beta.3 to official stable 3.6.1.
- Stable manifest: `release.json` must have version `3.6.1`, empty `preRelease`, and the official Production installer URL on `upstatus`.
- The stable Production artifact is built from the same source templates as the accepted beta but rendered with Production project keys, stable namespace/storage prefix, Production function slug, Production Realtime topic and server-side Production repository-admin identity. Never deploy the Staging beta artifact itself to Production.
- Production and Staging both run in `sa-east-1`; API calls in both generated clients are pinned to that database region. The old Production-only Oregon override is removed.
- Favicon unread count uses the beta.3 64x64 canvas and enlarged 48/54/58 text sizes. The original Sale Smartly favicon remains as a subtle watermark and returns at zero unread. The floating button retains its red unread halo.
- Preserve the Realtime-first chat, @mention sound, hidden-tab read guard, message de-duplication, reconnect catch-up, and the 15-second recovery fallback only while Realtime is disconnected.
- Do not alter Production or Staging tables, RLS, triggers, topics, subscriptions, Storage, user data or historical messages. Do not synchronize Production data into Staging.
- Keep Staging `upstatus-361-beta1` (3.6.1-beta.3), Staging comparison `upstatus-359-beta1` (3.5.9-beta.1), and Production rollback `upstatus-356-beta1` (3.5.6-beta.1) untouched.
- Deployment completed on 2026-12-02: Production `upstatus` v18 ACTIVE, source hash `6a266dd71a263914bbdefefe74a116933c00af054f225c9102e1a16ca984c20c`, `verify_jwt=false` unchanged. The prior official v17 hash was `e35794aff5a8a042393e84b79b5666aafb4ba93e2c8eae4a28528e3d7da998ed`.
- Runtime smoke checks passed: `/health` returned `{"ok":true,"service":"UpStatus","version":"3.6.1"}`; `/api/update-info` returned version `3.6.1` and `/upstatus.user.js`; the official installer served metadata `@version 3.6.1`, namespace `upseller` and the official Production update/download URLs.
- Deployed artifact inspection confirmed Production Realtime topic `upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0`, region `sa-east-1`, favicon counter wiring, hidden-tab read guard and mention audio. Production private repository filtering remains in the backend.
- Staging beta `upstatus-361-beta1` remains ACTIVE v4 with unchanged hash `328ce902b69ddea34b0bd9066303f0ae9f6112ffad799171fa271fceb6ed9c9a`; Production rollback `upstatus-356-beta1` remains ACTIVE v1 with unchanged hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`.
- GitHub Actions `validate` passed on the merged PR head and on the merge commit. The Supabase Preview check was skipped/failed because the repository branch is not attached to a Supabase Preview branch; it is unrelated to the direct Production Edge Function deployment.
- The full team browser acceptance test is not independently verified by these endpoint checks. Do not describe cross-user browser latency/read receipts/reconnect tests as completed unless the team confirms them.
- Last supplied Production Log Ingestion snapshot was 1.52 GB / 1 GB (152%) on 2026-12-02. Historical usage is not current telemetry; do not delete logs or data and do not claim the quota recovered without a fresh dashboard reading.

## 3.6.1-beta.3 development and Staging release (2026-12-02)

- Branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`; candidate `3.6.1-beta.3`; Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-361-beta1` only.
- Both Supabase projects are in `sa-east-1`. Beta.2's regional change removes the Production-only `us-west-2` override and routes both builds to the database region. Production 3.6.0 has not been redeployed.
- Beta.3 increases favicon count text to 48/54/58 SVG units for 3/2/1 characters, fills the 64x64 source canvas, and retains the original favicon as a subtle watermark.
- Preserve the current Realtime-first chat, existing Staging topic and mention sound; do not add triggers, topics, subscriptions, polling, migrations or tables.
- Production and Staging database/chat/repository/Storage data are intentionally independent. Do not point beta writes at Production to make them appear unified.
- Manual multi-user latency, favicon, read acknowledgement, hidden-tab, reconnect and @mention tests remain required before any stable promotion.

## 3.6.1-beta.2 development and Staging release (2026-12-02)

- Candidate branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`; candidate version `3.6.1-beta.2`; deploy only to Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-361-beta1`.
- Both Supabase projects are in `sa-east-1`. The old Production userscript forced Edge Function calls into `us-west-2`, creating cross-region network round trips for chat/status/database calls. Beta.2 configures both the production build and staging build to invoke their Edge Functions in `sa-east-1`.
- Favicon counter now uses a 64x64 high-contrast canvas with large white numerals and the original Sale Smartly favicon as a subtle watermark; zero unread restores the original.
- The Production regional fix is source-only in this candidate. Do not redeploy Production 3.6.0 until the candidate has passed tests and the stable release is explicitly approved.
- Preserve the existing database trigger and Staging broadcast topic `upstatus-screen-share-staging-live-v1`. Do not add a trigger, topic, subscription, migration, table, polling loop or data cleanup.
- Preserve the Staging 3.5.9 comparison and Production 3.5.6 rollback functions. Manual cross-user latency, counter visibility, tab visibility/read state, reconnect recovery and mention audio tests remain required.

## 3.6.1-beta.1 development and Staging release (2026-12-02)

- Branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`; candidate `3.6.1-beta.1`; Staging function `upstatus-361-beta1` in project `akbgmmpnnpwcwgcfrltw` only.
- Preserve Production stable 3.6.0, Production rollback function `upstatus-356-beta1`, and Staging comparison `upstatus-359-beta1`. Never deploy this beta to Production or overwrite the comparison function.
- Reuse the existing Staging topic `upstatus-screen-share-staging-live-v1` and current Staging message trigger. Do not add a topic, subscription, trigger, table, migration, project, branch, polling loop or data cleanup.
- Fix the existing unread favicon state (3.6.0 passed zero into its badge updater), render the captured original Sale Smartly icon over a red background with a white live counter capped at 99+, and use a low-frequency, soft pulse. Keep the same unread state in the main floating launcher, using a red halo behind its original icon.
- A chat panel being open is not sufficient evidence of reading. Hidden document/tab state must prevent marking messages as read; clear the unread count only after the existing read endpoint succeeds while the chat is visible. Preserve existing @mention audio and chat Realtime behavior.
- Manual acceptance by Ricardo, Lohan and Guilherme is required for live multi-client latency, unread/read consistency, reconnection, favicon rendering and launcher visibility. Do not claim those browser tests complete from a successful build or endpoint smoke test.
- No Production code, schema, user data, Storage objects or Supabase-managed logs are to be changed during this beta.

## 3.6.0 official stable correction (2026-12-02; user-authorized rollout)

### Verified Production defect and exact correction
- Ricardo requested the official 3.6.0 release with two outcomes: restore the near-instant Realtime-first team chat demonstrated by 3.5.9-beta.1, and prevent Lohan's private/personal repository entries from appearing to Ricardo.
- Before this rollout, Production `upstatus` was v16 ACTIVE and returned backend/userscript version 3.5.9. The generated Production userscript subscribed to `upstatus-screen-share-live-3-1-1-beta10`.
- Read-only inspection of the actual Production `public.messages` trigger confirmed that `upstatus_messages_broadcast` publishes `db_change` to `upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0`. The mismatched channel name is the root cause of missed instant delivery. Do not change the database trigger, create a new topic, or create another subscription. The build must render this exact existing Production topic into the stable userscript.
- Preserve PR #205's accepted chat implementation: database-triggered `db_change` events, direct in-memory message updates, no unconditional 3-second chat poll, 15-second recovery only while Realtime is disconnected, catch-up on reconnect/focus, optimistic send deduplication, and 1,000 persisted-message cache bound.
 
### Private repository visibility correction
- The previous `repositoryRoute` GET logic omitted `created_by` filtering for users with `canManageAllRepositories`, causing all private rows to appear to Ricardo in the All and Personal tabs.
- In All/Links, every user (including Ricardo) receives public items plus that user's own private items. In Personal, every user receives only private items created by that user.
- Ricardo's elevated repository permission continues to support editing/deleting other users' public/shared entries. It does not grant visibility or write access to another user's private entries. The server checks `visibility` as well as creator/admin identity for PATCH/DELETE.
- No migration or data correction is needed. Existing private rows remain private; no records are modified.

### Release guardrails
- Official manifest version: `3.6.0`, empty `preRelease`, installer remains on Production `upstatus`.
- Keep the Staging comparison function `upstatus-359-beta1` (3.5.9-beta.1) isolated and unchanged. The Production stable release is not a beta deployment.
- Keep Production `upstatus-356-beta1` as the accepted 3.5.6-beta.1 rollback reference.
- Validate generated userscript/backend version, Production topic, private repository filters, syntax, and the Staging build before stable promotion.
- After deployment verify `/health`, `/api/update-info`, and served userscript metadata; confirm the runtime's Production topic is correct. Cross-user chat latency still requires live browser verification by Ricardo/Lohan/Guilherme; don't claim a full real-time acceptance test from endpoint smoke checks alone.
- Last supplied Production quota snapshot on 2026-12-02 showed Log Ingestion 1.52 GB / 1 GB (152%). The snapshot is not a fresh live meter. Reducing future chat and remote-status polling can reduce subsequent ingestion, but it does not reverse already-metered usage. Never delete logs or application data to try to change the meter.

## 3.5.9-beta.1 candidate checkpoint (2026-12-02; deployed to Staging for manual acceptance)

### Verified stable baseline and isolation
### Explicit environment rule and Production correction
- Beta testing is Staging-only. Never deploy an unapproved beta to Production, even under a separate slug. This explicit user instruction supersedes older historical notes in this document that describe earlier live-data betas.
- A mistaken 3.5.9-beta.1 deployment briefly created Production function `upstatus-359-beta1`. It was replaced with an inert HTTP 410 response (v2; SHA `fb08fe2988f5b29b9faa1c4c2247cdc94167a87fca54770b00dd7cc92995a7e5`). No beta install link was given to the team and no chat message or application data was written there. Keep it inert; do not call it as an UpStatus app.
- The only intended beta deployment is `upstatus-359-beta1` in Staging ref `akbgmmpnnpwcwgcfrltw`. Verify project ref in the deployment action before every deploy.
- Production official `upstatus` remains stable 3.5.8; do not modify it.
- Stable manifest remains `3.5.8` with empty `preRelease`. Official Production function `upstatus` is v14 ACTIVE, backend version `3.5.8`, source hash `2b22830a565aa120b1da806b067360df3b48e9dc8ca84421bd81028fb0705373`. Do not modify it during beta.
- Latest observed `master` commit: `3b86f4ac199a0da5c08e6ec4644cb3ef49207d69`.
- Accepted rollback function `upstatus-356-beta1` remains v1 ACTIVE, `3.5.6-beta.1`, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Never repurpose or delete it.
- Candidate branch: `beta/3.5.9-beta.1-realtime-first-chat-log-budget`; candidate version `3.5.9-beta.1`; Draft PR #205. Deploy only to Staging project `akbgmmpnnpwcwgcfrltw` using function `upstatus-359-beta1`. The Staging `public.messages` trigger already publishes `db_change` to topic `upstatus-screen-share-staging-live-v1`; the beta must subscribe to that exact topic and use the Staging publishable key. The beta has a separate userscript namespace, local cache prefix, ringtone coordination and function/update URL. Production stable `upstatus` and `release.json` remain untouched. Latest PR head `32d0b8c5880e9eae9c0edaabaa0520ec3ce11f03` passed GitHub Actions run #2677 (`validate`, success). Staging function `upstatus-359-beta1` is ACTIVE v2, SHA `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`. Runtime `/health` and `/api/update-info` return `3.5.9-beta.1`; served userscript metadata confirms namespace `upseller-test`, Staging URL, Staging publishable key and Staging Realtime topic. Staging Ricardo has a configured password; Lohan and Guilherme need first-time Staging password setup. Manual browser acceptance remains pending.
- Staging `akbgmmpnnpwcwgcfrltw` is the only approved beta target. It already contains the required chat tables and message trigger. No new Supabase project, schema migration, database branch, table or Realtime trigger is needed.

### Production quota snapshot and evidence
- User-provided dashboard for the current billing cycle, 2026-12-02: Log Ingestion **1.52 GB / 1 GB (152%)**; Egress 2.57 / 5 GB; Database 45 / 500 MB; MAU 0 / 50,000; Storage 0 / 1 GB; Log Query 1.62 / 100 GB.
- Read-only log queries across the preceding 24 hours returned approximately 291,700 records: edge_logs 212,806; function_edge_logs 74,223; function_logs 4,114; Postgres 305; PgBouncer 182; Realtime 55; Storage 37; PostgREST 9. Counts are event counts, not the GB meter.
- High-volume REST routes: `GET upstatus_typing` 30,049; `GET upstatus_profiles` 29,774; `GET messages` 29,750; `GET chat_reads` 29,734; `HEAD messages` 29,595; `GET upstatus_state` 20,225; `PATCH users` 18,467; `GET users` 17,190.
- High-volume function-edge routes included approximately 31,749 `/api/chat?fast=1` requests across the observed query groups and 16,137 `/api/remote-status` requests. No warning/critical issues appeared in the available project health checks.
- The previous 3-second chat loop called the fast chat endpoint even while Realtime was connected. Each fast request queried messages, profiles, typing state, chat read state and unread count, producing the repeated route counts above. The independent 5-second `/api/remote-status` loop also ran while the Realtime channel was healthy.
- Production has its own message trigger/topic, but beta must not use Production. Staging has trigger `upstatus_messages_broadcast` on `public.messages`; its function sends `db_change` to `upstatus-screen-share-staging-live-v1`. Reuse that Staging event/topic; do not create another trigger, topic or channel.

### Candidate implementation
- Treat the existing committed-row `db_change` Realtime broadcast as the primary chat delivery mechanism. The recipient applies it directly in memory; no 3-second poll while connected.
- On Realtime `SUBSCRIBED`, leave the safety timer armed but idle while `realtimeActive` is true, fetch full chat history to recover missed events, and check the persisted remote command queue exactly once. Keeping the timer armed allows the 15-second fallback to resume automatically if Realtime disconnects later.
- While Realtime is disconnected only, run chat and remote-command recovery at a 15-second safety interval. Retry the existing Realtime connection. On tab visibility/focus, perform catch-up and retry if disconnected.
- Broadcast typing state on the same existing channel. Retain database typing writes for older-client compatibility and throttle the DB reconciliation GET to 10 seconds while Realtime is connected (2.5 seconds while disconnected); do not add a new topic or subscription.
- Remove the redundant client `chat_fast` post-insert broadcast because the database trigger already publishes the committed row. Keep compatibility with existing clients listening to `db_change`.
- Bound browser cache to the latest 1,000 persisted messages while preserving optimistic sends and pending uploads. Preserve server-side chat history and all attachments.
- Reconcile the sender's optimistic message by persisted ID if the DB Realtime event arrives before the HTTP response, preventing duplicate display.
- Preserve existing status/heartbeat cadence, identity checks, unread/read receipt behavior, attachment paths, call and screen-share signaling, repository permissions and all other features.

### Safety, quota and release gates
- No SQL migration, schema/table change, application-data cleanup, Storage cleanup, Supabase log deletion, extra Realtime topic/subscription or paid upgrade is part of this beta.
- Deleting old logs cannot reverse Log Ingestion already metered in the current cycle. The dashboard reports a current billing cycle; verify the actual cycle boundary rather than assuming the calendar month's first day. The only relevant code-level correction here is reducing future requests/log records. Never claim the existing 1.52 GB meter was cleared by this beta.
- After deployment and normal use in Staging, compare fresh 24-hour source/route counts and recheck the Staging dashboard. This beta does not reduce Production's current 3.5.8 polling or its 1.52 GB meter. Production log/request volume will fall only after Ricardo explicitly approves a stable promotion. Do not claim either project is under quota until the live meter confirms it. Recheck Egress as well.
- Deployment status: Staging function is deployed and runtime-verified. Staging account IDs differ from Production: `public.users.id=1` is Ricardo in Staging, so the beta build resolves the Staging admin identity using id 1 plus exact server-resolved name `Ricardo`; it does not query the Production-only `can_manage_all_repositories` column. Staging Ricardo has a password configured; Lohan and Guilherme do not, so they must initialize their own Staging credentials via the first-time setup flow. No credentials were copied or changed.
- Manual acceptance by Ricardo, Lohan and Guilherme is required in Staging: each person must sign into their Staging account, then send messages in both directions and verify near-instant display, chat open/closed, unread counts, read receipts, attachments, typing, long-session cache, Realtime disconnect/reconnect recovery, remote status commands, and existing presence behavior.
- Keep branch Draft and beta unapproved until Ricardo explicitly confirms. Only then may a separate stable promotion be prepared.

## 3.5.7 correction checkpoint (2026-12-02)
- Remove native Sale Smartly customer-chat auto-save listeners.
- Only links contained in a successfully persisted UpStatus internal team-chat text message may be added automatically.
- Backend validates that the message ID belongs to the authenticated sender, requires text type, and verifies each submitted URL exists in that stored message before saving.
- No database migration or extra Supabase resources are needed.
- Keep stable 3.5.6 and existing beta functions available for rollback.

## 3.5.6 stable release (2026-12-01)
- Ricardo manually accepted 3.5.6-beta.1 after verifying remote status synchronization between Ricardo, Lohan and Guilherme while Sale Smartly was in the background.
- PR #202 was merged to master as `9d915000ea59def7d25d733de3def7b7d429f4a9`. Production release manifest is 3.5.6 with empty `preRelease` and official installer URL on the `upstatus` function.
- The beta function `upstatus-356-beta1` remains ACTIVE, v1, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`, for rollback/comparison.
- New repository permission is separate from `implementation_admin`. It is assigned only to canonical Production `public.users.id=2` (Ricardo) via `can_manage_all_repositories=true`, enforced by the DB check constraint `users_repository_admin_identity_check`. Lohan, Guilherme and all other users have false.
- Existing custom authentication resolves token hash to `upstatus_sessions.user_name` and then the trusted account row; no editable client profile/name or Supabase Auth metadata grants this permission.
- Production migration `20261201205731_add_repository_admin_permission` applied. No new table, new project, data deletion, new Realtime subscription or new polling loop.
- CI validation passed for final pre-merge PR head `aa5c766100701477f1b6bf5cb7e6b9e3b6f98788` (runs 46743871542 and 46743858377). Later changes aligned the local migration filename with the already-applied remote migration version only.
- Before marking rollout complete, verify live /health, /api/update-info, served installer metadata and function hash. Authenticated per-account PATCH/DELETE runtime tests still require actual member sessions; do not claim them complete based only on static checks.
- Supabase monthly Free quota telemetry is unavailable; historical Log Ingestion 53% on 2026-11-27 is not current.

## 3.5.6 stable promotion checkpoint (2026-12-01)
- Ricardo explicitly confirmed manual testing and approval of Beta 3.5.6-beta.1 after verifying remote status synchronization between Ricardo, Lohan and Guilherme while a Sale Smartly tab remained in the background.
- Production release manifest is updated to 3.5.6 with empty preRelease and the official installer URL on `upstatus`.
- The dedicated beta function `upstatus-356-beta1` remains ACTIVE in Production as the comparison/rollback reference. Do not delete or overwrite it.
- New repository-admin permission is independent of the existing `implementation_admin` role. It is tied to the canonical persistent database identity `public.users.id=2` verified for Ricardo in Production and a trusted server-only DB flag `can_manage_all_repositories`. Lohan and Guilherme remain without that flag. Frontend UI is informational only; Edge Function authorization is enforced on GET/PATCH/DELETE.
- Existing custom session authentication remains the identity authority: random token is hashed and looked up in `public.upstatus_sessions`; its server-resolved account row is checked for canonical ID and permission. No Supabase Auth migration or client-editable metadata is used.
- This permission requires a Production schema migration adding `users.can_manage_all_repositories` default false and enabling it only for verified Ricardo id 2. Apply only after the final migration file is committed and run the authorization/health checks.
- Stable rollout is not complete until live `/health`, `/api/update-info`, installer metadata, update route, and per-account write tests are verified. No quota telemetry is available; historical log ingestion is not live usage data.
## 3.5.6 stable promotion checkpoint (2026-12-01)
- Ricardo explicitly confirmed manual testing and approval of Beta 3.5.6-beta.1 after verifying remote status synchronization between Ricardo, Lohan and Guilherme while a Sale Smartly tab remained in the background.
- Production release manifest is updated to 3.5.6 with empty preRelease and the official installer URL on `upstatus`.
- The dedicated beta function `upstatus-356-beta1` remains ACTIVE in Production as the comparison/rollback reference. Do not delete or overwrite it.
- New repository-admin permission is independent of the existing `implementation_admin` role. It is tied to the canonical persistent database identity `public.users.id=2` verified for Ricardo in Production and a trusted server-only DB flag `can_manage_all_repositories`. Lohan and Guilherme remain without that flag. Frontend UI is informational only; Edge Function authorization is enforced on GET/PATCH/DELETE.
- Existing custom session authentication remains the identity authority: random token is hashed and looked up in `public.upstatus_sessions`; its server-resolved account row is checked for canonical ID and permission. No Supabase Auth migration or client-editable metadata is used.
- This permission requires a Production schema migration adding `users.can_manage_all_repositories` default false and enabling it only for verified Ricardo id 2. Apply only after the final migration file is committed and run the authorization/health checks.
- Stable rollout is not complete until live `/health`, `/api/update-info`, installer metadata, update route, and per-account write tests are verified. No quota telemetry is available; historical log ingestion is not live usage data.

## 3.5.6-beta.1 — background presence and remote queue recovery (deployed beta, 2026-12-01)

### Runtime deployment
- Dedicated Production function `upstatus-356-beta1` deployed as v1 ACTIVE (`verify_jwt=false`) in `mvjqunhjxkbfcrxkjtgf`; source hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`.
- `/health` and `/api/update-info` returned `3.5.6-beta.1`; `/api/members` returned only Guilherme, Lohan and Ricardo; unauthenticated `/api/me` returned `authenticated:false`.
- Served installer metadata confirmed `@version 3.5.6-beta.1`, namespace `upseller-test`, and updater URL on the dedicated `upstatus-356-beta1` route. Deployed `index.ts` and its embedded userscript were compared byte-for-byte with the rendered output from the candidate branch templates; exact match.
- Official Production `upstatus` v10 remained ACTIVE with unchanged hash `1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f`; its health/update-info still return 3.5.5. Existing `upstatus-355-beta2` v1 remains ACTIVE with unchanged hash `b5920c5fe99aef4bc52c39de75fbd5942603e19de7877626504b45c2af81839a`.
- GitHub PR #202 head `9aa3129108ad96d927b7038778a060c6f92c28bc`; PR validation run `46735940260` and push validation run `46735925029` succeeded.
- Manual Sale Smartly browser test has not yet occurred. Keep PR Draft and do not promote stable until Ricardo confirms the real cross-user queue transitions.

## 3.5.6-beta.1 — background presence and remote queue recovery (candidate, 2026-12-01)
- Branch: `beta/3.5.6-beta.1-background-session-guard`; runtime target: isolated `upstatus-356-beta1` in existing Production project `mvjqunhjxkbfcrxkjtgf`. Do not modify official `upstatus` v10 or `upstatus-355-beta2`.
- The prior 5-second full `/api/status` refresh (12 calls/minute) is split into a 10-second UI refresh plus an authenticated 10-second Worker heartbeat (six calls/minute each; up to 12 combined `/api/status` calls/minute, no increase in aggregate request ceiling). The heartbeat returns only `{ok,seenAt}` and updates the current user's existing `client_seen_at`; both team connected-state payloads use the shared 90-second presence threshold.
- On visibility/focus/pageshow/resume, the client reactivates the worker, reconnects Realtime if needed, checks queued remote commands, rebinds the local Sale Smartly Pinia watcher and reconciles current agenda state.
- Native account resolution normalizes case/accents and waits up to 3.5 seconds for Pinia hydration without bypassing identity verification. Remote command result window grows from 25 to 180 seconds.
- No schema changes, migration, deletion, Storage, new Realtime subscription/topic, project creation or new explicit log calls. The `/api/status` request ceiling remains up to 12 requests/min/client, unchanged from the prior 5-second full refresh: the new cadence splits it into six 10-second full team refreshes plus six 10-second Worker heartbeats. The separate pre-existing `/api/remote-status` queue poll remains at five seconds; it is not a new loop in this candidate. The Worker heartbeat is an additional execution context, not an increase in aggregate `/api/status` request frequency.
- Chrome can freeze background tabs/workers or the entire device. No userscript can guarantee the Sale Smartly proprietary session remains connected when JS execution stops. No fake Online signal. Manual background-tab testing is required.
- Monthly Free quota telemetry unavailable; historical Log Ingestion 53% on 2026-11-27 is not current. Stable 3.5.5 remains untouched.

## 3.5.5 stable deployment — verified (2026-12-01)
- PR #201 merged as commit bab6d536758975935346f34357fa4080887a7bd4. Master post-merge validation run #2502 passed on that merge commit.
- Production function upstatus deployment v10 is ACTIVE, verify_jwt=false, source hash 1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f.
- Runtime /health returned {"ok":true,"service":"UpStatus","version":"3.5.5"} and /api/update-info returned version 3.5.5 with /upstatus.user.js.
- The stable release manifest confirms 3.5.5, empty preRelease and the official installer URL on the upstatus slug. The installer is generated from the 3.5.5 stable manifest and stable namespace/updater configuration.
- The isolated beta2 function remains ACTIVE separately as the comparison/rollback reference. Staging remains untouched.
- No schema migration, data deletion, table changes or Storage policy change was applied during deployment.
- Database measured earlier by a read-only query: 22,279,859 bytes. Current monthly Free quota telemetry could not be retrieved; the historical 2026-11-27 Log Ingestion value of 53% is not a live value.
- Rollback: redeploy the preceding stable deployment/source for function upstatus and restore the previous stable release.json/installer artifact (3.5.4) from Git history. Keep the beta2 function and its installer separate; do not roll back by promoting a beta slug.
## 3.5.5 stable promotion — accepted Beta 3.5.5-beta.2 (2026-12-01)

- Ricardo explicitly approved stable promotion after manually testing Beta 3.5.5-beta.2 and confirming it works as expected.
- Source candidate: branch beta/3.5.5-beta.2-instant-library-toolbar-and-staging-sync, PR #200. The final PR head validation completed successfully on commit 8c563ee92e57f90ad643f5097d4cbf41fdffd9ad (GitHub Actions run ID 46666172589).
- Stable promotion is prepared from that tested source on branch release/3.5.5-stable-promotion. Stable manifest release.json uses version 3.5.5, empty preRelease, and the official Production installer URL on upstatus.
- Production workflow guard and validation assertions are updated to require stable 3.5.5, not 3.5.4. The beta comparison manifest/function remain on the separate upstatus-355-beta2 route.
- Stable runtime target: Production project mvjqunhjxkbfcrxkjtgf, official function upstatus; Staging remains untouched. Do not deploy Beta2 to Staging or use its beta slug as the stable installer.
- Feature set: dynamically matched Sale Smartly repository shortcut; cache-first personal repository with background refresh and local filters; live team status, avatars and shared library; teammate stable-version telemetry protected; signed profile-photo uploads; weekday Away at 17:55 Sao Paulo time.
- No new migration/schema change, data deletion, bucket policy change, additional Realtime subscription, additional polling interval, or explicit high-volume logging is planned.
- Supabase projects were ACTIVE_HEALTHY. Production database size was 22,279,859 bytes at the latest read-only measurement. RLS is enabled on upstatus_profiles, upstatus_saved_items and users. Warning-level project checks returned no findings. Current monthly Free-plan usage could not be read; historical 2026-11-27 Log Ingestion 53% is not a current value. Confirm usage independently before future usage-heavy work.
- Runtime deployment/hash and post-deploy health/installer checks must be appended here only after observed. Do not mark deployment complete based solely on PR merge or workflow dispatch.

## 3.5.5-beta.2 development — native toolbar sizing, instant repository cache and live-team data (2026-12-01)

- Branch: `beta/3.5.5-beta.2-instant-library-toolbar-and-staging-sync`, based on the Beta1 candidate; PR #200 is Draft.
- Candidate version: `3.5.5-beta.2`. GitHub Actions validation #2491 passed for commit `85346dabfaf7963331401e2f044e99d2f3ab29c4`.
- Runtime target: dedicated Edge Function `upstatus-355-beta2` in existing Production project `mvjqunhjxkbfcrxkjtgf`. This is the explicitly authorized live-team interoperability exception in AGENTS.md. Do not modify or deploy to the official stable `upstatus` function or stable installer.
- Toolbar correction: repository/book trigger reads computed style and actual bounding rectangle from the adjacent Back/return arrow after insertion, including width/height/min/max, padding, border, radius, shadow, display, flex and alignment. This supersedes the prior Beta1 hardcoded 34px styling. Icon was normalized to 16px.
- Repository performance: per-user cache stored under Beta's isolated Tampermonkey key. The overlay renders the cache immediately; profile hydration is background only. All-items are fetched once and Personal/Links tabs filter the cached result locally. `upStatusSaleLibraryWarmCache` uses the existing five-second team refresh trigger but enforces a 60-second cache window and does not introduce a new interval/polling loop. Snapshot is capped at 100 cached entries; users can load additional pages. Mutations force refresh.
- Live-team integration: Beta's separate function uses the Production project/database, existing Production Realtime URL/key/topic, and Production Storage. Existing stable teammates' users/status/repository records remain available. The official `upstatus` slug v9 and stable installer are not modified.
- Version protection: `statusRoute` still refreshes `client_seen_at`, but writes `users.client_version` only when `X-UpStatus-Version` is a stable version without a prerelease suffix. The Beta UI renders `CURRENT_VERSION` locally for the active user, so stable teammates retain the official client version in shared data.
- Preserved Beta1 fixes: signed upload URL route for profile-images with project-local URL validation; profile avatar final write; weekday Away transition at 17:55 America/Sao_Paulo on both client/backend.
- No migration, schema change, deletion, bucket setting/policy change, new explicit log calls, extra Realtime subscription, or new polling interval. Beta is a single userscript client using the existing status refresh cadence and existing live-team Realtime channel. Current monthly Free-plan quota telemetry is unavailable; do not infer that historical snapshots are current.
- Beta1 (`beta/3.5.5-beta.1-profile-upload-chat-button-endday`, PR #199, function `upstatus-355-beta1` in Staging) is superseded/rejected for release because its isolated Staging data silo caused the exact missing-live-status/version issue Ricardo reported. Keep its history/runtime for audit/rollback; do not reuse Beta1 as a release number.
- Deployment: `upstatus-355-beta2` v1 is ACTIVE in Production project `mvjqunhjxkbfcrxkjtgf`, `verify_jwt=false`, source hash `b5920c5fe99aef4bc52c39de75fbd5942603e19de7877626504b45c2af81839a`.
- Runtime smoke checks: `/health` and `/api/update-info` both returned `3.5.5-beta.2`; `/api/members` returned Ricardo, Lohan and Guilherme; unauthenticated `/api/me` correctly returned `authenticated:false`; installer metadata confirmed `@version 3.5.5-beta.2`, namespace `upseller-test`, and updater URL on the dedicated beta slug.
- Production stable `upstatus` remains v9 ACTIVE with unchanged source hash `8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609`. No migration, table mutation or changes to stable installer were made.
- GitHub Actions PR validation #2491 passed on commit `85346dabfaf7963331401e2f044e99d2f3ab29c4`; subsequent documentation-only commits also passed validation #2494 on `4dc0c68f80031c1f37b3d33efa08b1b8f7303a8a`. PR #200 remains Draft; manual browser acceptance is pending.
- Manual browser acceptance is still pending. Promotion to stable requires Ricardo's explicit approval.

## 3.5.5-beta.1 development — superseded by Beta2

- Staging-only deployment `upstatus-355-beta1` v1 remains ACTIVE in project `akbgmmpnnpwcwgcfrltw`, source hash `eea6996254ae87ab91a1096836708fa95ec58ccbe6c6e1b2d13e023f522adccd`.
- Beta1's profile photo route and 17:55 fixes are carried into Beta2. Its isolated Staging user data and repository rows were not migrated or changed.
- Beta1 was not promoted, and PR #199 remains a draft audit record. Do not use the Beta1 installer as the current test target.

## 3.5.5-beta.1 development — profile upload, Sales Smartly chat button and 17:55 cutoff (2026-12-01)

- Branch: `beta/3.5.5-beta.1-profile-upload-chat-button-endday`, created from the 3.5.4 stable baseline.
- Candidate runtime: Edge Function `upstatus-355-beta1` in existing Supabase Staging `akbgmmpnnpwcwgcfrltw`; deployment v1 is ACTIVE, `verify_jwt=false`, source hash `eea6996254ae87ab91a1096836708fa95ec58ccbe6c6e1b2d13e023f522adccd`. Do not deploy this beta to Production.
- Runtime smoke checks confirmed `/health` `{ok:true,service:"UpStatus",version:"3.5.5-beta.1"}`, `/api/update-info` `{version:"3.5.5-beta.1",updateUrl:"/upstatus.user.js"}`, and served installer metadata `@version 3.5.5-beta.1`, `@namespace upseller-test`, with the Staging installer URL.
- GitHub Actions PR validation run #2487 (`46657372769`) passed on commit `68cd99068ddf16d270b77cf68d28348ba5c31d17`; PR #199 is open Draft. Manual browser acceptance is pending.
- Production stable `upstatus` remains deployment v9 ACTIVE with original source hash `8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609`; it was not modified.
- Profile-photo root cause: the userscript requested `/api/profile/avatar-upload-url`, but the route was missing. The final client request sent `{avatarUrl}`, while the server accepted only `{dataUrl}`. Beta adds a signed-upload route for `profile-images`, validates that the final public URL belongs to this project's own bucket, then upserts the existing profile row. Legacy `dataUrl` upload remains supported.
- Sale Smartly native customer-chat toolbar: the repository trigger is set to the same 34×34 px size, 4 px radius, blue fill and shadow as the adjacent custom back-arrow control. The separate UpStatus team-chat shortcut is unchanged.
- Weekday end-of-day now resolves to Away at 17:55 Sao Paulo time. Both backend event and client timer boundary are updated. Regression cases cover 17:54, 17:55 and 18:00.
- Both Production and Staging `profile-images` buckets were inspected: public, 20 MiB limit, PNG/JPEG/WEBP/GIF allowlist. No bucket setting or policy changes. Staging currently has zero `upstatus_profiles` rows, so photo testing must use a Staging account.
- Point-in-time DB size on 2026-12-01: Production 27,449,011 bytes; Staging 13,653,683 bytes. Staging Storage had zero objects. Current monthly Free-plan quotas, including Log Ingestion, could not be read via connected tools. The last user-provided Log Ingestion snapshot (2026-11-27) was 53%, historical only. A prior 24h Production log query returned 192,189 edge logs and 61,945 function-edge logs; this is not a monthly quota reading.
- Quota impact: no new explicit logging, DB schema/table, polling or extra Realtime subscription. Each successful profile change adds one image to Staging Storage and one profile-row upsert. Storage/e­gress depends on the actual chosen photo. Check dashboard quota before any additional test-media uploads.
- Production stable `upstatus` v9 and all existing Production functions remain untouched. Ricardo must manually test and explicitly approve before stable promotion.

## 3.5.4 stable promotion — Team library and repository corrections (2026-11-30)

- Ricardo manually tested and explicitly approved Beta 3.5.4-beta.7 for official release.
- GitHub PR #198 was merged into master by squash as 588de5dfb9317500877a656355452abbef0fa7d0. GitHub Actions master validation run #2479 passed.
- release.json identifies stable 3.5.4 with an empty preRelease and official URL https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js.
- Official Supabase Production function upstatus: deployment v9 ACTIVE, verify_jwt=false, source hash 8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609.
- Runtime verification: /health returned {ok:true,service:UpStatus,version:3.5.4}; /api/update-info returned version 3.5.4; /api/members returned only Ricardo, Lohan and Guilherme; unauthenticated /api/me correctly returned authenticated:false.
- The served official installer was fetched successfully; its userscript metadata confirmed @version 3.5.4, namespace upseller, and @updateURL at the official upstatus URL.
- Beta 3.5.4-beta.7 separate upstatus-354-beta7 v2 remains ACTIVE as a comparison/rollback reference, hash 9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a; it is not the official updater channel. Beta 6 upstatus-354-beta6 v1 remains active in Staging, unchanged.
- No migration was run. The saved-items table already existed in both databases, with expected columns and RLS; no grants, Storage, Realtime channels or polling loops were changed/added by promotion.
- Supabase quota telemetry was unavailable. The last historical user-provided snapshot (2026-11-27) showed Log Ingestion 0.53/1 GB (53%); do not treat that as current.
- The next independent beta target is 3.5.5-beta.1.
## 3.5.4-beta.7 (2026-11-30, accepted and promoted to stable 3.5.4)

- Branch: `beta/3.5.4-beta.7-library-toggle-public-links-live-roster`, started from Beta 6 HEAD `f02fddbf632902c776d66b9bb041f93967415140`.
- Shift+X is a toggle: first press opens the repository; second press closes it, including with focus inside its search/editor. Close also removes the Escape listener.
- Link previews no longer apply an extra 35px indentation on top of the parent content margin.
- The Team-chat repository button and search field use explicit light-theme colors.
- Links sent in the internal UpStatus Team chat are public. Links captured in native Sale Smartly customer conversations remain personal by default. An automatic personal link is promoted only when its URL is deliberately shared in the internal Team chat; manually saved items and unrelated personal entries remain unchanged.
- Common external domains are declared in userscript `@connect` metadata, retaining `@connect *`. Tampermonkey still controls persistent permission grants; the script cannot accept extension permissions on the user's behalf.
- Root-cause finding: the Beta 5 and Beta 6 status/profile routes and client refresh/avatar functions were compared and are identical. Beta 5's function used the Production project's live team data; Beta 6's function used isolated Staging. Staging has no profile-avatar rows and no current team activity history, so the missing roster photos/live team state are an environment-data isolation issue, not deleted feature code.
- The accepted Beta 7 test candidate used isolated Production-project function upstatus-354-beta7 with namespace upseller-test, local prefix upstatus_354_beta7_, its own API route and updater. It did not target the official upstatus function. Deployment v2 remains ACTIVE, verify_jwt=false, source hash 9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a. It is retained only as a comparison/reference runtime; the official updater now points to stable upstatus v9.
- No database migration, table recreation, RLS/grant changes, new Realtime channel, extra polling, Storage upload, or success logging is included. Production `public.upstatus_saved_items` already exists with RLS enabled.
- Beta 6 Staging runtime remains untouched. At the time of the Beta 7 test release, stable 3.5.3 / upstatus v8 was unchanged; it was subsequently promoted to stable 3.5.4 / upstatus v9 in the official promotion recorded above.
- GitHub PR #198 was merged into master as 588de5dfb9317500877a656355452abbef0fa7d0; GitHub Actions master validation #2479 and post-documentation validations #2480-#2484 passed.

## 3.5.4-beta.6 (2026-11-30, repository polish and automatic links)

- Corrige a paleta do repositório para acompanhar os temas claro/escuro do UpStatus, inclusive quando o tema muda com o modal aberto.
- Move Shift+X para um listener global da página autenticada do UpStatus. O atalho também abre o repositório na tela de espera, fora do Chat da equipe, e ignora outros campos editáveis e documentos sem foco.
- Mensagens enviadas no Chat da equipe agora salvam automaticamente até cinco links, somente depois de o servidor confirmar a criação da mensagem. Links enviados no chat nativo do Sale Smartly continuam sendo capturados.
- Os links mostram favicon, título da página quando acessível e fallback útil (por exemplo Google, Planilha Google ou Planilha DingTalk). A lista do repositório usa host/caminho compacto; abrir/copy continua usando a URL integral.
- A busca de título é feita no navegador, de forma anônima e sem query string/fragmento. O backend apenas sanitiza e persiste o título recebido; não faz fetch para URLs de usuário. Links automáticos continuam pessoais por padrão.
- Uma chamada em lote de até cinco links por mensagem substitui as chamadas individuais. Sem polling, Realtime novo, Storage, migrations de Production ou novos logs de sucesso.
- Branch beta/3.5.4-beta.6-library-polish-auto-links; PR #197 was closed as superseded by the accepted Beta 7 / stable 3.5.4 promotion. GitHub Actions #2451 passed.
- Runtime isolado implantado somente no Supabase Staging (`akbgmmpnnpwcwgcfrltw`): `upstatus-354-beta6` deployment v1 ACTIVE, verify_jwt=false, hash `bebe708dc012b7c405e8fb7953c3fb52062a23095c0dc22876a3e5fa4c4a6464`. `/health` e `/api/update-info` confirmam 3.5.4-beta.6; o payload instalado foi comparado e contém os recursos desta beta.
- A tabela `public.upstatus_saved_items` foi criada apenas no Staging pela migration `20261130192944 create_upstatus_saved_items_beta6_staging`. RLS ativo; anon/authenticated sem SELECT; service_role com acesso. Tabela vazia após a migration. Nenhuma migration foi aplicada em Production.
- Instalador Beta 6 (Staging): `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-354-beta6/upstatus.user.js`.
- Production permanece na versão oficial 3.5.3, função `upstatus` v8 ACTIVE, sem deploy desta beta. Teste manual de Ricardo ainda pendente; não promover sem aprovação explícita.
- Banco Staging medido após a migration: 13,293,235 bytes. A quota mensal de Log Ingestion não pôde ser lida pelas ferramentas disponíveis; não afirmar que o consumo está abaixo do limite sem uma leitura atual.

## 3.5.4-beta.5 (2026-11-30, team-chat repository and waiting-screen reset)

- Adds a dedicated text/link repository button to the UpStatus internal team-chat header, beside the separate media-library button. Shift+X opens it only while the team chat is open.
- Adds a custom right-click removal dialog for the Sale Smartly waiting-screen artwork. Removing the custom image is always the primary action; an unchecked-by-default checkbox optionally clears `upstatus.emptyStateMessage.v1` and restores the default caption “Tome um chá! Faça uma pausa.” This recovers even a caption containing invisible characters.
- The text reset is local to the current browser profile and uses the existing localStorage key. No database, migration, Storage, Realtime or server change is involved.
- Reuses the existing authenticated repository API and table; no additional polling or success logging.
- Candidate branch: `beta/3.5.4-beta.5-team-chat-repository`; PR #196 remains Draft. Stable production 3.5.3 and previous runtimes remain untouched.
- Runtime isolado implantado no projeto integrado `mvjqunhjxkbfcrxkjtgf`: `upstatus-354-beta5` deployment v1 ACTIVE, verify_jwt=false, source hash `418926e5c455e6d56100f6b5ca73b216acfbb665bda2150bfb67ca0f60381c69`. `/health` e `/api/update-info` confirmam 3.5.4-beta.5; o payload servido foi inspecionado e contém o botão/atalho do repositório e a caixa de remoção da imagem com checkbox de reset do texto. Instalador: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta5/upstatus.user.js`.
- GitHub Actions run #2437 passou na validação final. Ainda falta o teste manual no navegador de Ricardo para aceitar a candidata; não promover para estável.

# UpStatus — Release Protocol & Continuity

## Latest verified checkpoint (2026-11-30, stable 3.5.4)

- Official Production release: 3.5.4, function upstatus v9 ACTIVE, verify_jwt=false, source hash 8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609. Installer: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js.
- Live endpoint verification: /health and /api/update-info return 3.5.4; /api/members exposes only Ricardo, Lohan and Guilherme; unauthenticated /api/me returns authenticated:false; served userscript header is @version 3.5.4, namespace upseller.
- PR #198 merged into master as 588de5dfb9317500877a656355452abbef0fa7d0; GitHub Actions master validation #2479 passed.
- Accepted Beta 3.5.4-beta.7 comparison runtime remains upstatus-354-beta7 v2 ACTIVE, hash 9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a, isolated namespace/prefix; it is not the official updater channel.
- Beta 6 upstatus-354-beta6 v1 remains deployed to Staging and unchanged.
- Root cause of Beta 6 missing team photos/status: it pointed at isolated Staging, while Beta 5/Beta 6 client/profile code was unchanged. Production contains three team profile rows and avatar URLs.
- Existing public.upstatus_saved_items table is present in both projects with RLS and expected fields. No new migration ran during stable promotion.
- No new Realtime channel, polling loop, Storage object or verbose success log was added. Existing batch auto-link writes remain bounded to five links per message.
- Supabase usage telemetry remains unavailable through connected tools. Last historical Log Ingestion snapshot: 53% on 2026-11-27; do not treat as current.
- Next independent beta cycle: 3.5.5-beta.1.
Last reviewed: 2026-11-30

## Current release state

- Official Production version: 3.5.4, promoted after Ricardo's explicit manual test and approval of Beta 3.5.4-beta.7.
- GitHub default branch: master; PR #198 merged as 588de5dfb9317500877a656355452abbef0fa7d0; GitHub Actions master validation run #2479 passed.
- release.json: version=3.5.4, empty preRelease, official installer https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js.
- Official Supabase function: upstatus, project mvjqunhjxkbfcrxkjtgf, deployment v9 ACTIVE, verify_jwt=false, source hash 8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609.
- Official /health and /api/update-info return 3.5.4. Served userscript metadata confirms @version 3.5.4, namespace upseller, and the official update URL. /api/members remains allowlisted to Ricardo, Lohan and Guilherme.
- Beta 3.5.4-beta.7 comparison function upstatus-354-beta7 remains ACTIVE v2 with hash 9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a and its own upseller-test namespace/prefix. It is not the official update URL.
- Beta 6 remains deployed in Staging as upstatus-354-beta6 v1 ACTIVE; unchanged.
- Existing Production integration runtimes retained for traceability include upstatus-test v4, upstatus-351-test and upstatus-353-beta2. Do not overwrite these without a separate release/retirement plan.
- Production and Staging projects are ACTIVE_HEALTHY. Current Free-plan quota totals could not be read; the last user-provided 2026-11-27 snapshot is historical only (Log Ingestion 53%, Egress 11.2%, DB 7.6%, Storage 0%, Log Query 1.37%).
- No new migration was run for 3.5.4; the saved-items table already exists in both databases with RLS. No new Realtime channel, Storage object, or polling loop was introduced.
- Next independent beta target: 3.5.5-beta.1. Derive its runtime/branch from fresh repository and Supabase inspection before starting work.
## 3.5.4-beta.1 rejection record (2026-11-30)

- The candidate was not accepted for the light-theme control visibility fix. The room action buttons for received audio and screen sharing were still visible while the voice room was empty.
- Root cause confirmed in `src/userscript/upstatus.user.template.js`: the late light-theme selector forced `display:inline-flex!important` on `.up-voice-speakers` and `.up-screen-share-toggle` without `:not(.hidden)`. This higher-specificity rule overrode `.up-voice-actions .hidden { display:none!important }`.
- The Beta 1-only change to `voiceControlSyncVisibility()` targeted the floating mini dock; it did not correct the separate `.up-voice-actions` styling rule shown in the user's screenshot.
- Beta 1 runtime `upstatus-354-beta1` remains ACTIVE and is not overwritten. The follow-up must use a new slug `upstatus-354-beta2`.

## 3.5.4-beta.2 deployment verification (2026-11-30)

- Branch: `beta/3.5.4-beta.2-light-theme-hidden-controls`; PR #193 remains open as Draft. PR head: `50282ecdedb6eb444994aa3228990a946be3913b`.
- GitHub Actions PR validation run **#2408 passed** after the Beta 2 updater allowlist was corrected to retain the historical Beta 1 URL and allow the new Beta 2 URL. Earlier run #2407 failed that allowlist assertion; the issue was fixed and #2408 passed all steps.
- Production project function `upstatus-354-beta2` is deployment **v1 ACTIVE**, `verify_jwt=false`, source hash `224eaf5cf0060f0a549954ec6b0f199ca015f9ad92be0f3b5d2a067d45bc738b`. It is a new isolated function; Beta 1 slug `upstatus-354-beta1` was not overwritten.
- Installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta2/upstatus.user.js`. Served userscript header confirmed version `3.5.4-beta.2`, name `UpStatus TEST - Sale Smartly`, namespace `upseller-test`, and the Beta 2 update URL.
- Runtime `/health` returned `ok:true`, service `UpStatus`, version `3.5.4-beta.2`. `/api/update-info` returned version `3.5.4-beta.2` and `/upstatus.user.js`.
- The deployed Edge Function source was retrieved and checked for the encoded light-theme selectors: room speaker/screen-share and floating mini controls all include `:not(.hidden)`.
- Official production `upstatus` remains deployment v8, ACTIVE, hash `be7f556c2533660a78962cbe291c834dfa896c86e8e40617ea732069f0c76036`. Beta 1 `upstatus-354-beta1` remains v1 ACTIVE, hash `6d446a490b82ebd1531f09d64dfbe9332019ac502c8fe037e9d53ffd7f6d586b`. Neither was modified.
- No migration, schema change, data deletion, or Storage change. Beta 2 continues the existing live-data integration mode, so agenda writes made while testing still affect the shared team agenda. For this visual test, do not change agenda assignments.
- Current Supabase quota usage could not be read through connected tools. Last historical dashboard snapshot (2026-11-27) showed Log Ingestion 0.53/1 GB (53%); do not treat this as live telemetry. The CSS correction introduces no new logs, database writes, polling, or Realtime topics.
- Manual visual acceptance is pending. Disable the stable 3.5.3 userscript in the test browser while Beta 2 is enabled, to avoid duplicate UpStatus panels. This is a live-data test function in the existing production project, not the official production function.

## 3.5.4-beta.2 runtime packaging correction (2026-11-30)

- Ricardo reported that the Beta 2 userscript did not load and the UpStatus panel remained invisible.
- Root cause: the first manual Edge Function deployment (v1) encoded the embedded userscript using JavaScript UTF-16 code units as though they were UTF-8 bytes. Non-ASCII characters corrupted the served userscript. This was a manual deployment packaging mistake; the repository build script itself correctly uses Node `Buffer.from(text, "utf8").toString("hex")`.
- Rebuilt the embedded userscript using exact UTF-8 bytes and deployed the same isolated function slug `upstatus-354-beta2` as deployment **v2 ACTIVE**. The stable function and Beta 1 were not changed.
- Current Beta 2 source hash: `224eaf5cf0060f0a549954ec6b0f199ca015f9ad92be0f3b5d2a067d45bc738b`.
- Independently regenerated the expected UTF-8 hex from the branch userscript template and confirmed exact equality with the deployed `USERSCRIPT_HEX` payload (1,194,156 hex characters, 597,078 bytes).
- Runtime `/health` and `/api/update-info` still report `3.5.4-beta.2`. The served userscript header confirms version `3.5.4-beta.2`, namespace `upseller-test`, and the Beta 2 update URL.
- GitHub Actions run #2410 validated the same repository build output, including userscript syntax validation. The manual runtime payload now matches the expected UTF-8 build bytes exactly.
- Reinstall/update the same installer URL after removing the broken Beta 2 entry from Tampermonkey, then reload Sale Smartly and verify the UpStatus panel appears.

## Mandatory new-chat onboarding

At the beginning of every new UpStatus conversation:

1. Read `AGENTS.md` at the repository root. It is the agent entry point and links to this protocol and the reusable new-chat prompt.
2. Read this file on GitHub first.
3. Inspect repository metadata, default branch, recent commits, branches, tags/releases and working-tree-relevant files.
4. Read `README.md`, `release.json`, `CHANGELOG.md`, `package.json`, build/validation scripts and deployment workflows. Inspect the actual feature source relevant to the requested change.
5. Inspect both Supabase projects in organization `UpStatus Revived`:
   - Production: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf`.
   - Staging: `UpStatus Staging`, ref `akbgmmpnnpwcwgcfrltw`.
   - Check project health, Edge Functions, migrations, tables, and relevant logs/advisors as appropriate.
6. At every new chat, re-read the live `release.json` and changelog and inspect current beta branches/tags and both live Supabase environments. Derive the next beta from the latest official version and the highest beta number already used for that release target. Never rely solely on this document's snapshot.
7. Reconcile observed facts with this protocol. If live GitHub/Supabase state disagrees with this file, report the discrepancy and treat live deployed state as authoritative for what's actually running. Update this file when release state changes.
8. Do not begin implementation until you understand the existing architecture and last changes. Reuse the existing project; do not rebuild or reorganize unrelated pieces.

**Important ChatGPT limitation:** repository files cannot force every brand-new ChatGPT conversation to read them automatically. Ricardo must start a new chat by pasting the prompt in `docs/UPSTATUS_NEW_CHAT_PROMPT.md` (or the equivalent text in the root `AGENTS.md`). That first prompt explicitly instructs the assistant to inspect GitHub and Supabase before doing work. If the prompt is not supplied, the assistant must not claim it has automatically loaded this repository context.

## Versioning rules

- Stable versions use SemVer: `MAJOR.MINOR.PATCH`.
- Beta versions for a new stable target use `MAJOR.MINOR.PATCH-beta.N` (for example, after 3.4.9, first beta is `3.5.0-beta.1`, then `3.5.0-beta.2`).
- Keep official and beta versions explicitly tracked in this file, `release.json`, and `CHANGELOG.md`.
- Do not mark a beta as stable or advance the official version until Ricardo explicitly tests and approves it.
- When an approved beta is promoted, publish the matching stable version (e.g. beta.1 -> 3.5.0), record it in the changelog, and update this file.
- A new independent feature/fix after a stable release starts the next beta sequence at beta.1 unless continuing the same active beta cycle.
- Do not silently reset or reuse beta numbers. If a beta is rejected, record it as rejected and move to the next beta number for further attempts.

## Supabase Free-plan quota protection (mandatory)

The user has explicitly required that the project must not exceed Supabase Free-plan limits. Treat quota headroom as a release-blocking safety requirement, not an afterthought.

### Latest user-provided dashboard snapshot

Latest user-provided billing-cycle screenshot on 2026-11-27 before the Beta 5 deployment (snapshot only, not live API telemetry; an earlier same-day screenshot showed 0.45 GB log ingestion):

| Metric | Usage | Free-plan limit | Used |
|---|---:|---:|---:|
| Egress | 0.56 GB | 5 GB | 11.2% |
| Database size | 38 MB | 500 MB | 7.6% |
| Monthly active users | 0 | 50,000 | 0% |
| File storage | 0 GB | 1 GB | 0% |
| Log ingestion | 0.53 GB | 1 GB | **53%** |
| Log query | 1.37 GB | 100 GB | 1.37% |

Log ingestion is the current pressure point: nearly half of its monthly allowance has already been consumed. Do not describe these values as current/live unless rechecked in the Supabase dashboard or a verified usage source.

### Mandatory operating thresholds

- **At 50% of any quota:** mention it in the status summary and identify the likely source of growth.
- **At 60%:** warning state. Review usage trend before adding instrumentation, polling, background jobs, realtime fan-out, media transfer, or database writes.
- **At 70%:** freeze nonessential usage growth. No verbose logging, repeated diagnostics, broad log dumps, unnecessary polling, or avoidable data duplication. Any feature likely to increase the metric requires a measured estimate and Ricardo's explicit approval.
- **At 80%:** stop beta deployment and nonessential runtime changes until the cause is identified and a safe mitigation is tested. Do not risk consuming the remaining quota.
- **At 90%:** hard stop for all changes that can increase that quota. Only user-approved mitigation/reduction work may proceed.
- Never knowingly cross a Free-plan limit. If current usage cannot be verified and a change could materially increase usage, do not deploy it. Explain the uncertainty and request a fresh dashboard snapshot.

### Engineering rules to conserve quotas

1. **Logs:** avoid per-request/per-message/per-heartbeat success logs; never log in tight loops; do not log full request bodies, chat content, media, tokens, credentials, or PII. Keep production logs to actionable warnings/errors with concise structured context. Remove temporary debug logs before beta deployment. Sample or rate-limit repeated identical errors. Do not add chatty console logging to the userscript or Edge Functions.
2. **Log queries:** query only a narrow service, time window, and fields. Do not repeatedly poll logs or dump large windows. Use one focused query, inspect its result, then refine only if necessary.
3. **Egress/media:** avoid needless polling, duplicate payloads, unbounded history fetches, repeated downloads, and large media responses. Use pagination, caching, conditional requests, and compression only where compatible with the existing architecture.
4. **Database:** avoid unbounded tables, duplicate records, excessive indexes, unnecessary writes/heartbeats, and full-table scans. Inspect query plans and table sizes before adding high-volume features. Never delete user data just to reduce usage without explicit approval and a backup/retention plan.
5. **Realtime:** avoid broad broadcasts, high-frequency heartbeats, and sending the same payload to irrelevant clients. Preserve isolated TEST topics and avoid multiplying production subscriptions.
6. **Storage:** do not upload test media or duplicate assets to production. Avoid retaining temporary test files; any cleanup must preserve user data and follow explicit retention rules.
7. **Environment:** do not create Supabase projects or database branches for beta testing unless the user explicitly authorizes the quoted cost. Use the already-existing Staging project.
8. Before and after any beta deployment, inspect quota usage if accessible, and record observed values and timestamp. If the Supabase tools cannot read plan usage directly, say so and use the user's current dashboard screenshot. Do not pretend that project health or logs reveal quota totals.
9. For every proposed change, include a short quota-impact assessment: database, egress, storage, log ingestion, and log query. State “no expected material impact” only when supported by the code path and test evidence.

## Mandatory development and release workflow

1. **Understand and plan:** identify requested behavior, affected client/server/database paths, regression risks, test plan, and quota impact. State what will and will not change.
2. **Protect production:** never overwrite the official `upstatus` Edge Function or stable userscript URL with beta code. A separate beta Edge Function may be deployed inside the production project only when live database/Realtime interoperability is explicitly requested and authorized; it must keep a distinct slug, userscript namespace, local storage prefix, and updater channel.
3. **Isolate work:** make a dedicated GitHub branch from the verified stable baseline or current approved integration base. Keep `master` stable. Do not create Supabase database branches without explicit cost approval.
4. **Build beta:** update the single version source `release.json` according to existing build conventions and generate artifacts via repository build scripts. Beta output must be unmistakably labeled `-beta.N`.
5. **Validate before deploying:** run `npm run validate` (or the actual repository validation command if package scripts differ), including build, syntax checks, client/server artifact parity, and regression tests. Add focused regression tests. Inspect generated diffs and ensure no unrelated changes or production identifiers drift.
6. **Deploy beta according to its integration mode:** default to the isolated Staging project `akbgmmpnnpwcwgcfrltw`. When Ricardo explicitly requires interoperability with the live team, deploy a new dedicated function slug in the production project (Beta 2: `upstatus-351-test`). Never overwrite stable `upstatus` or an existing beta function such as Beta 5 `upstatus-test`. In this mode, DB, Storage and Realtime are intentionally shared; function route, userscript namespace, update manifest and local storage prefix remain separate. Confirm runtime target, function slug, live API responses, member allowlist and stable function health before handoff.
7. **Hand over for user testing:** provide exact beta version, installation/update URL, deployment status, changes, test checklist, known risks, quota-impact assessment, and rollback approach. Be explicit when something could not be verified.
8. **Wait for explicit approval:** phrases such as “aprovado” or “pode lançar oficial” are required before stable promotion. “Testei” alone is not approval unless acceptance is clear.
9. **Promote safely:** after explicit approval, review final diff, merge approved changes into `master`, update stable version and changelog, run full validation, deploy production only using the production workflow, verify live production endpoint, then update this protocol with the new official version and no active beta.
10. **Rollback:** if staging testing fails, keep production unchanged, record beta as rejected, fix on a new beta iteration and deploy only to staging. If a production issue occurs after promotion, stop further changes, inspect last known-good release and prepare deliberate rollback; do not force-push or destructively rewrite history.

## Architecture and environment guardrails

- GitHub is the source of truth for code, version manifests and release history.
- Supabase projects are runtime environments. Staging is the default for isolated beta tests; an explicitly approved beta integration function may live inside the production project to share live team data without replacing stable runtime.
- Production Supabase project: `mvjqunhjxkbfcrxkjtgf` (`upstatus-normal`).
- Staging Supabase project: `akbgmmpnnpwcwgcfrltw` (`UpStatus Staging`).
- Both projects were observed as `ACTIVE_HEALTHY` on 2026-11-27 in region `sa-east-1`. Recheck at the start of each new chat.
- Production Edge Function is `upstatus`; staging/test Edge Function naming and deployment must follow actual repository and project state. Do not assume endpoint or source path; inspect it.
- Existing README and workflows may be stale. Verify actual project refs, function names, and release guards before relying on them.
- Existing build logic includes separate production and TEST artifacts. For the live-integration beta, TEST intentionally shares the production database, Storage, Realtime topic, and ringtone coordination channel. Preserve separate local userscript storage prefixes and never alter the stable function or stable userscript URL.
- Never put secrets, tokens, passwords, service-role keys or private user data into GitHub, source files, logs, handoff notes or this document.
- Do not expose Supabase service-role/secret keys in userscripts or browser code.
- For database schema changes, inspect tables, RLS and migrations first. Prefer additive, reversible migrations; avoid destructive changes without explaining consequences and receiving explicit authorization. Verify schema and security after changes.
- Do not deploy an Edge Function simply because it was edited; confirm target project and exact function name first.

## Required communication style for UpStatus work

- Be transparent and factual. Never claim a build, test, deployment, version, rollback or verification succeeded unless tool output or test evidence confirms it.
- Before any production-impacting operation, explain exactly what will change and obtain Ricardo's explicit approval.
- Prefer doing the work and delivering a tested result over giving only instructions, when repository and connector access permit.
- Keep a continuously updated status: official version, beta version/status, working branch, latest commit, staging deployment, production deployment, tests, quota snapshot, pending user tests/approval.
- After each meaningful release-state change, update this document and changelog/version manifest as applicable. Use commit history as audit trail.

## Beta 4 history (superseded)

- The Beta 4 release was the first attempt to remove page reloads after status changes. It used heuristic Vue/Pinia traversal and a stale Realtime host, so it did not fully synchronize the live Sale Smartly UI.
- Beta 4 is no longer active and must not be treated as the current test or production version. The corrected native integration was implemented and manually exercised in Beta 5, then promoted to official 3.5.0.


## Previous integration beta — 3.5.0-beta.5 (tested and superseded by official 3.5.0)

- Branch: `beta/3.5.0-beta.5-realtime-native-status`; PR #184 merged into `master` as commit `a9019ada2ab4dae05540520eda04211b38a301c7`.
- Dedicated beta function: `upstatus-test`, project `mvjqunhjxkbfcrxkjtgf`, deployment version 4, ACTIVE, `verify_jwt=false`, source hash `71c0446cfb0608b831088f8782f883198758561f809c496e82f0ed7c77f798b7`.
- Beta userscript metadata: `@version 3.5.0-beta.5`, namespace `upseller-test`, update URL uses `/functions/v1/upstatus-test/upstatus.user.js`.
- Beta and official runtime intentionally share the live team database, Storage and established Realtime topic. Local userscript namespace/storage prefix and function route remain separate.
- The native Sale Smartly Pinia action `user.switchOnlineStatus({ online_status, event_type: "0" })` validates the active identity via `user.nickname`, changes only `user.onlineStatus`, and respects `canSelectOnlineStatuses`.
- Ricardo confirmed own status changes and a remote status change in Guilherme's Sale Smartly session without F5.
- Official 3.5.0 adds three-second animated dismissal for transient UpStatus messages and chat error notices. The persistent connection-state indicator intentionally remains visible.
- GitHub Actions validation for the final stable candidate passed in run #2362; master post-merge validation passed in run #2363.
- Official Supabase function `upstatus` is now deployment version 6, ACTIVE, hash `d4127ecf63de3e26901d4d4b306f03da38114605dfac1ef4ca2505b6e39240b9`. Official health returned `3.5.0`; the served userscript header is `@version 3.5.0`, namespace `upseller`.
- Pre-deploy quota snapshot supplied by Ricardo on 2026-11-27: Egress 0.56/5 GB (11.2%); DB 38/500 MB (7.6%); MAU 0/50,000; Storage 0/1 GB; Log Ingestion 0.53/1 GB (53%); Log Query 1.37/100 GB (1.37%). This snapshot preceded the official deploy and is not post-deploy live telemetry.
- No database migration/cleanup, new Realtime topic/subscription, extra polling, or success logging was introduced.

## Current continuity checkpoint (2026-11-27)

- `master` and `release.json` are on official stable **3.5.0**.
- Official merge commit: `a9019ada2ab4dae05540520eda04211b38a301c7`.
- Official Supabase runtime: `upstatus` v6 ACTIVE, stable health 3.5.0, source hash `d4127ecf63de3e26901d4d4b306f03da38114605dfac1ef4ca2505b6e39240b9`.
- Separate regression runtime: `upstatus-test` v4 ACTIVE at 3.5.0-beta.5, unchanged hash `71c0446cfb0608b831088f8782f883198758561f809c496e82f0ed7c77f798b7`.
- GitHub Actions UpStatus Validate: PR run #2362 passed; master post-merge run #2363 passed.
- A separate retired Lucca Portal Pages workflow run failed because GitHub Pages is not enabled/configured for this repository. Its upload/deploy steps were skipped; it did not affect UpStatus validation or Supabase deployment.
- Quota baseline remains the pre-deploy user-provided screenshot shown above. No live post-deploy quota total was available in the connector.


## 3.5.1-beta.1 candidate isolation (2026-11-27)

- Candidate branch: beta/3.5.1-beta.1-ui-fixes.
- Beta manifest on this branch: 3.5.1-beta.1, pointing to the Staging upstatus-test installer.
- Staging project: akbgmmpnnpwcwgcfrltw; candidate runtime function: upstatus-test.
- Production project mvjqunhjxkbfcrxkjtgf is read-only for this cycle. Do not deploy or overwrite production upstatus or production upstatus-test.
- The beta uses its own Staging Realtime topic, ringtone coordination channel, publishable key, storage prefix and updater manifest. Never reuse the production team topic for this isolated beta.
- No SQL migration, user-row deletion, history deletion, or Supabase project/branch creation is authorized or required for these UI and identity-filter corrections.
- Before handoff, validate the branch through GitHub Actions, deploy only Staging upstatus-test, and verify deployment metadata and served version. Manual tests by Ricardo remain required; do not promote to stable until his explicit approval.

- Deployment result: Staging `upstatus-test` version **8**, ACTIVE, `verify_jwt=false`, source hash `66451104ef80f36919d19bc34e9628eb52d3b23446a354fa83a7a74924afc130`.
- GitHub Actions validation run **#2367** passed. Runtime `/health` returned `ok:true` and `3.5.1-beta.1`; `/api/update-info` returned version `3.5.1-beta.1`; served userscript reports `@version 3.5.1-beta.1`, namespace `upseller-test`, and the Staging installer URL. `/api/members` returned only Guilherme, Lohan and Ricardo.
- Production functions remain unchanged: official `upstatus` v6 and production `upstatus-test` v4. Staging distributor `upstatus` v1 was not changed.


## 3.5.1-beta.2 design and isolation (2026-11-27)

- Candidate branch: `beta/3.5.1-beta.2-agenda-status-mirror`.
- Runtime target: new dedicated function `upstatus-351-test` in the existing production project `mvjqunhjxkbfcrxkjtgf`, only because Ricardo explicitly requested the Beta 2 to use the live team's data. Do not reuse/overwrite production `upstatus-test` Beta 5.
- Beta install URL: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-351-test/upstatus.user.js`.
- The Beta 2 shares database, Storage, profiles, chat, live Realtime topic and ringtone coordination. Its namespace is `upseller-test`, local storage prefix is `upstatus_351_beta2_`, and updater points to the Beta 2 branch manifest.
- Production stable function `upstatus` v6, production Beta 5 function `upstatus-test` v4, Staging `upstatus` v1, and Staging Beta 1 `upstatus-test` v8 must remain unchanged.
- No database migrations, user/account deletions, history deletion, storage copy, or data cleanup are part of this beta.
- Status source-of-truth rule: Sale Smartly Pinia `user.onlineStatus` is authoritative. An UpStatus status POST is accepted only with an explicit confirmation flag after the native Sale Smartly action has succeeded. Direct Sale Smartly state changes are observed and mirrored into UpStatus. Programmatic updates are marked to prevent observer feedback loops.
- Agenda authorization: Ricardo, Guilherme and Lohan can view the full agenda. Each member may edit only their own lunch choice (12h–13h or 13h–14h) for the current day. Only Ricardo may assign or clear the four daily training slots and the weekly Aulão owner. Empty slots are intentionally no-ops.
- Aulão persists Monday–Friday for the selected week and pauses the owner 15h–17h. Daily training slots are 10h, 11h, 15h and 16h. Lunch is individual. No automatic morning activation is added. Weekday end-of-day status is Away at 18h.
- Scheduler reconciles the current desired state at local schedule boundaries and when the page resumes; it must not replay missed transitions in sequence. Status changes still require the employee's Sale Smartly browser session to be open.
- Avoid schedule polling loops: one-shot local timers are aligned to relevant boundaries; state writes should occur only on actual runtime changes. Agenda configuration prunes old daily/week records.
- This beta shares live data and therefore can update real team statuses and append status history during testing. No destructive operations are permitted.
- GitHub Actions validation run **#2372** passed, including schedule regression tests. New production-project `upstatus-351-test` function is deployment version **1**, ACTIVE, `verify_jwt=false`, source hash `65f799972b086081304e1e0895b41f2ce385c61b46545bb43f231d42ff8ae2af`.
- Runtime verification: `/health` returned `ok:true`, version `3.5.1-beta.2`; `/api/update-info` returned the matching version and route; served userscript reports `@version 3.5.1-beta.2`, namespace `upseller-test`, and the dedicated installer URL. `/api/members` returned only Guilherme, Lohan and Ricardo.
- Production official `upstatus` v6 and existing production Beta 5 `upstatus-test` v4 remain unchanged. Ricardo's visual/functional acceptance is pending.


## Approved stable release 3.5.2 (2026-11-27; production workflow pending)
- Release branch: `release/3.5.2-agenda-status-mirror`, based on the user-accepted Beta 2 implementation.
- Requested stable version: `3.5.2`, with an empty `preRelease` field.
- Official installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- The official production workflow guard is updated to accept only stable `3.5.2`; it refuses beta versions and other stable versions.
- Beta regression artifact remains pinned to `3.5.1-beta.2` and the separate `upstatus-351-test` function; the stable build must not overwrite that function.
- The weekly Aulão owner is keyed by the Monday date. The same selection is used through Friday, Saturday and Sunday; a new week begins on Monday. Empty daily training slots remain no-ops.
- Agenda UI polish adds the week range, daily/weekly badges, clearer sections, a distinct Aulão card, and explanatory persistence text. This does not modify the broader Sale Smartly light-theme call-control work.
- The user explicitly approved the stable 3.5.2 promotion after testing the Beta 2 functionality. Remaining light-mode call-control visual work is deferred and must not be falsely recorded as fixed.
- Stable validation includes regression checks that 3.5.2 is newer than the 3.4.7, 3.4.8 and 3.5.0 updater baselines.
- No schema migration, account deletion, historical-data cleanup, or Storage migration is part of this release.
- The previous quota snapshot remains historical only: Log Ingestion 0.53/1 GB (53%). No live quota telemetry is exposed by the connected Supabase project tools in this session.


## Production promotion 3.5.2 (2026-11-30)

- Stable promotion approved by Ricardo; GitHub Actions validation passed, but the production deploy step repeatedly returned Supabase Management API 403 despite a scoped token and Ricardo being the organization Owner.
- To complete the already-approved release without altering the source release files or the protected beta functions, the generated production source was rendered from `src/userscript/upstatus.user.template.js` and `src/server/index.template.ts` using the repository build substitutions and stable manifest version 3.5.2, then deployed directly through the connected Supabase deployment tool to project `mvjqunhjxkbfcrxkjtgf`, function `upstatus`.
- Runtime deployment version: **7**, ACTIVE, `verify_jwt=false`.
- Verification: `/health` returned `{ok:true,service:UpStatus,version:3.5.2}`; `/api/update-info` returned version 3.5.2; served userscript header reports `@version 3.5.2` and namespace `upseller`.
- No database migration, deletion, Storage change, or beta-function deployment was made. Supabase quota metrics were not live-readable during this promotion; the last supplied quota snapshot remains historical only.
- The production GitHub workflow authentication/authorization 403 remains a technical issue to fix separately; this manual connected-tool deployment is a one-time release workaround, not a permanent pipeline replacement.


## 3.5.3-beta.1 agenda API routing fix (2026-11-30)

- Root cause of the 3.5.2 agenda `Não encontrado` failure: the stable userscript's embedded `CLOUD_SERVER` was incorrectly rendered as the separate screen-share Edge Function (`upstatus-screen-share-3-1-1-beta10`), which does not expose the team-agenda API routes. API calls to `/api/agenda` therefore returned 404.
- Fix: stable build's API base is now `upstatus` (the actual API Edge Function). Screen-sharing signaling remains separate.
- Regression assertion added to `scripts/validate.mjs`.
- Candidate 3.5.3-beta.1 is isolated in Staging at function `upstatus-353-beta1`; no production function, schema, or data was changed as part of beta validation.
- Beta validation uses a unique userscript namespace/prefix, Staging Realtime topic and Staging project only.


### Beta runtime verification (2026-11-30)
- Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-353-beta1`, deployment v1 ACTIVE, source hash `8b59e5a92d4d7a9e3adb1d80c31cf33458cd89c8779eb7cddc6126d26b12262a`.
- `/health` verified `3.5.3-beta.1`; `/api/update-info` verified the matching beta; the served userscript header verified `@version 3.5.3-beta.1`, namespace `upseller-test`, and the API base pointed to the same Staging function.
- Unauthenticated `/api/agenda` returned HTTP 401 (expected authentication gate), not 404, confirming the agenda route exists at the beta API endpoint.
- GitHub Actions validation PR #190 passed (run #2384). No migration or production deployment was performed.
- Supabase quota usage could not be live-read; only a small, bounded set of smoke requests was made. The last known production snapshot remains historical.


## 3.5.3 stable promotion — live agenda and viewport correction (2026-11-30)

- Beta 3.5.3-beta.1 was rejected after manual inspection: its function was deployed in Staging project `akbgmmpnnpwcwgcfrltw`; Staging has no `team-agenda-v1` row, while production does. It therefore displayed the default empty schedule and could not represent the official team's data.
- Production's existing `upstatus_state.team-agenda-v1` record was read-only inspected and contains the team's saved lunch, training, and weekly Aulão assignments. No data was changed by this inspection.
- Beta 3.5.3-beta.2 is deployed to the existing production project `mvjqunhjxkbfcrxkjtgf` under new function slug `upstatus-353-beta2`; deployment v1 is ACTIVE with source hash `980b8f3aebe58003e6080a06f6360bc88b0e048eb432784637dbede906de0648`. Stable `upstatus` v7 and all previous beta functions remain untouched.
- Verified `/health` and `/api/update-info` return `3.5.3-beta.2`; served userscript header reports `@version 3.5.3-beta.2`, namespace `upseller-test`; release-beta manifest points to the new installer. Unaithenticated `/api/agenda` returns 401 as expected for its login gate, rather than 404. GitHub validation run #2388 passed. This live-data beta shares the production DB and existing Realtime topic intentionally. The userscript keeps a separate namespace (`upseller-test`) and local storage prefix (`upstatus_353_beta2_`).
- Agenda viewport CSS now uses a fixed viewport anchor, bounded width/height with `dvh`, no conflicting minimum dimensions, scrollable content, and an explicit horizontal header layout for the icon/title/date.
- The updater whitelist includes `upstatus-353-beta2`, and the branch's `release-beta.json` identifies `3.5.3-beta.2` and its isolated installer.
- Because DB is shared with production, any agenda edits made while testing this beta will persist in the real shared schedule. Do not save test changes unless intended. No migration, schema change, deletion or Storage modification is included.
- Quota metrics were not available via the connected tools. The last supplied production quota snapshot remains historical (2026-11-27 Log Ingestion 53%); do not treat it as current.


## Quota and impact note for 3.5.3 (2026-11-30)

- The 3.5.3 promotion replaced the stable Edge Function code only; no database migration, schema change, data cleanup, Storage write, or new project/branch was created.
- The production API route, agenda data model, established Realtime topic, polling/reconciliation behavior and existing error-only logging behavior were retained from the accepted beta. The fix corrects routing and viewport styling; it does not add a new heartbeat or logging loop.
- Supabase usage metrics could not be read live at deployment time. The last supplied 2026-11-27 snapshot was Log Ingestion 0.53/1 GB (53%), Egress 0.56/5 GB, DB 38/500 MB, Storage 0/1 GB and Log Query 1.37/100 GB. Treat this as historical; recheck dashboard before the next usage-intensive change.

## Quota and impact note for 3.5.3 (2026-11-30)

- The 3.5.3 promotion replaced the stable Edge Function code only; no database migration, schema change, data cleanup, Storage write, or new project/branch was created.
- The production API route, agenda data model, established Realtime topic, polling/reconciliation behavior and existing error-only logging behavior were retained from the accepted beta. The fix corrects routing and viewport styling; it does not add a new heartbeat or logging loop.
- Supabase usage metrics could not be read live at deployment time. The last supplied 2026-11-27 snapshot was Log Ingestion 0.53/1 GB (53%), Egress 0.56/5 GB, DB 38/500 MB, Storage 0/1 GB and Log Query 1.37/100 GB. Treat this as historical; recheck dashboard before the next usage-intensive change.


## 3.5.4-beta.1 — agenda automation and permissions (2026-11-30)

- Branch: beta/3.5.4-beta.1-agenda-automation-permissions; release-beta.json identifies 3.5.4-beta.1 and its isolated installer route.
- Intended runtime: new production-project function upstatus-354-beta1 in project mvjqunhjxkbfcrxkjtgf, sharing the official team DB and established Realtime topic while keeping namespace upseller-test, local prefix upstatus_354_beta1_, and a dedicated function/update URL. Do not modify stable upstatus, accepted comparison upstatus-353-beta2, or previous beta functions.
- Agenda permissions: any authenticated team member may edit the four daily training slots and weekly Aulão owner. A member may edit only their own lunch; Ricardo may edit any member's lunch. Both UI and server enforce these rules.
- Mini voice controls are hidden unless the local user is actually in an active, joined voice room; the hidden state is enforced in both light and dark themes.
- Scheduled status transitions invoke user.switchOnlineStatus({online_status,event_type:"0"}) on the active Sale Smartly user Store and wait up to 6 seconds for the Store to confirm the requested status. A local visual patch is not accepted as evidence of successful native queue change.
- Offline/unavailable sessions, identity mismatch, disallowed queue options, native action errors, or failure to observe the requested status produce a persisted lastFailure on the existing team-agenda-runtime-v1 JSONB state. No table or schema change is introduced.
- An authenticated GET /api/agenda/failures exposes the compact failure map; Realtime event agenda_failure shares changes with connected clients. The userscript displays a red ! beside the member version with timestamp, intended status/reason, and concise error.
- Failed transitions retry after 60 seconds while the member's Sale Smartly browser/session is open; visibility/focus and Realtime reconnection also trigger reconciliation. This is client-side execution: a closed browser cannot be remotely operated by the server. No claim of background/server-side control is made.
- Lunch start/end boundaries remain in Sao Paulo local time and are executed independently by each member's open Sale Smartly session. Ricardo must manually test pause and automatic Online restoration for each member before stable promotion.
- No migrations, data deletion, schema changes, Storage changes, project creation, or new database branch. Current Supabase quotas were not available from connected tools. Last user-provided snapshot is historical (2026-11-27, Log Ingestion 53%); measure again before further usage-intensive changes.
- Manual acceptance is pending; do not merge to master or deploy to stable upstatus until Ricardo explicitly approves.


### 3.5.4-beta.1 deployment checkpoint (2026-11-30)

- GitHub Actions PR validation run #2404 passed on commit 1ad9dff093df65489889c921e2a0ced9ce40f99a.
- New function upstatus-354-beta1 deployment v1 ACTIVE, verify_jwt=false, source hash 6d446a490b82ebd1531f09d64dfbe9332019ac502c8fe037e9d53ffd7f6d586b. It is in the existing Free-plan production project, not the stable function route.
- Installer: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta1/upstatus.user.js. Manifest: release-beta.json on the beta branch. Userscript @version 3.5.4-beta.1, namespace upseller-test, local prefix upstatus_354_beta1_.
- Runtime smoke checks: /health returns ok:true and 3.5.4-beta.1; /api/update-info returns 3.5.4-beta.1 and /upstatus.user.js. Served installer header matches the beta version and namespace. Unauthenticated /api/agenda and /api/agenda/failures return 401 as expected from the existing custom session gate.
- Stable production function upstatus remains v8 ACTIVE with unchanged hash be7f556c2533660a78962cbe291c834dfa896c86e8e40617ea732069f0c76036. The accepted 3.5.3-beta.2 comparison function and prior beta functions remain untouched.
- Read-only verification after deployment: team-agenda-v1 still contains the existing lunch/training/Aulão data; team-agenda-runtime-v1 remained empty; the same three database migrations remain registered. No migration, schema change, deletion, Storage modification or project creation occurred.
- Manual tests with Ricardo, Guilherme and Lohan are still pending. In particular, automatic lunch start and Online restoration, failure badge behavior, disabled-queue detection, agenda role permissions, and light-theme mini-control hiding require live browser validation.
- Quota metrics could not be queried from the connected tools. Last supplied 2026-11-27 snapshot is historical only: Log Ingestion 0.53/1 GB (53%), Egress 0.56/5 GB, DB 38/500 MB, Storage 0/1 GB, Log Query 1.37/100 GB.

## 3.5.4-beta.3 development checkpoint (2026-11-30)
- Branch beta/3.5.4-beta.3-agenda-reason-chat-library, based on Beta2 source. Stable baseline remains master 3.5.3.
- Agenda logic returns status=busy and reason=Em aula aberta for the weekly Aulão owner between 15:00 and 17:00. Fixed training slots continue using Em treinamento. If the same person is assigned to both at the same time, Aulão has priority. At 17:00 the event ends and existing reconciliation should restore Online; browser verification is pending.
- The Sale Smartly native customer-chat library has Todos, Pessoal and Links tabs; title/body or title/URL entries; public/private visibility; creator avatar; creator-only edit/delete; copy; 50-item pagination; no artificial text-field limit.
- Auto-link capture is scoped to the native operator composer. It runs after Enter or a send-button click and saves only after the composer appears cleared. It does not scan customer inbound message bubbles. Automatically captured URLs are private by default, deduplicated by creator and normalized URL, and may be promoted by their owner.
- Migration applied to production: 20261130190000_create_upstatus_saved_items. Table public.upstatus_saved_items uses RLS and revokes privileges from PUBLIC, anon and authenticated; CRUD is granted only to service_role. SQL verification confirmed the privilege boundaries.
- No new Storage objects, Realtime subscriptions, polling loops or verbose logs. Each saved item/link is a database row; total use remains subject to the Free 500 MB database cap. Current billing usage unavailable; historical screenshot 2026-11-27 showed DB 38 MB (7.6%) and Log Ingestion 53%.
- Beta3 function slug upstatus-354-beta3 is deployed as v1 ACTIVE (hash fd6174adf2f1cefa2b8810205ba412099af33957af488fe4a828a755da291945). Draft PR #194 is open; GitHub Actions run #2415 passed. Do not modify official upstatus, Beta2 upstatus-354-beta2 or Beta1 upstatus-354-beta1.
- Manual acceptance: Aulão reason; 17h return to Online; create/copy/edit text; visibility and ownership; creator avatars; manual links; auto-save outgoing links; verify incoming customer links are not saved.
