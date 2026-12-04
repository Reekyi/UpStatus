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

## Live candidate checkpoint (2026-12-02; UpStatus 3.6.2-beta.1)

- Official stable remains **3.6.1**, Production project `mvjqunhjxkbfcrxkjtgf`, function `upstatus` v18 ACTIVE, hash `6a266dd71a263914bbdefefe74a116933c00af054f225c9102e1a16ca984c20c`.
- Candidate branch `beta/3.6.2-beta.1-call-audio-devices`; version **3.6.2-beta.1**; Staging target `upstatus-362-beta1` in `akbgmmpnnpwcwgcfrltw`, separate updater/storage/ringtone identifiers.
- Preserve existing Staging 3.6.1-beta.3 function `upstatus-361-beta1` v4, comparison `upstatus-359-beta1` and Production rollback `upstatus-356-beta1`.
- Scope: audio-device selection and local mic monitor in expanded/minimized team-call controls. Active mic change uses WebRTC `replaceTrack`; loopback is local only; output selection uses `setSinkId` when supported.
- No webcam capture, schema/migration, Realtime trigger/topic/subscription, Storage or polling change. Existing screen sharing and voice logic remain.
- Candidate is Staging-only and PR Draft until CI, runtime smoke tests and manual acceptance by Ricardo, Lohan and Guilherme. Stable manifest and Production function stay unchanged.
- Latest Supabase issue checks on both projects report complete without warning-level findings (2026-12-02), not live quota telemetry. Historical Production Log Ingestion snapshot was 1.52 GB/1 GB, not current usage.
## Live verified checkpoint (2026-12-02; UpStatus 3.6.1 stable promotion)

- Ricardo explicitly approved promotion of the Staging candidate 3.6.1-beta.3 to the official stable **3.6.1** release.
- Stable manifest on `master`: version `3.6.1`, empty `preRelease`, installer `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Production project: `mvjqunhjxkbfcrxkjtgf`, region `sa-east-1`, ACTIVE_HEALTHY. Official `upstatus` function is now v18 ACTIVE, embedded backend version `3.6.1`, source hash `6a266dd71a263914bbdefefe74a116933c00af054f225c9102e1a16ca984c20c`. Previous Production deployment was v17, hash `e35794aff5a8a042393e84b79b5666aafb4ba93e2c8eae4a28528e3d7da998ed`.
- Runtime smoke checks passed on 2026-12-02: `/health` returned `3.6.1`; `/api/update-info` returned version `3.6.1`; official `/upstatus.user.js` served metadata `@version 3.6.1`, namespace `upseller` and the Production installer/update URL. Embedded userscript confirms the Production Realtime topic and `sa-east-1` routing.
- Staging candidate stays isolated: `akbgmmpnnpwcwgcfrltw`, function `upstatus-361-beta1`, ACTIVE v4, version `3.6.1-beta.3`, source hash `328ce902b69ddea34b0bd9066303f0ae9f6112ffad799171fa271fceb6ed9c9a`.
- Production and Staging both use `sa-east-1`. The new stable artifact routes Production Edge Function requests to the database region and subscribes to the existing Production chat topic `upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0`. Do not change the database trigger or create another topic.
- Candidate changes: readable 64x64 favicon counter, retained source icon watermark, red unread halo, hidden-tab read guard, existing @mention audio, Realtime-first chat and disconnect-only recovery.
- Production and Staging are separate Supabase databases and Storage environments. Their messages, users, profiles and repository entries do not synchronize.
- Preserve Staging comparison `upstatus-359-beta1` v2, hash `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`; preserve Production rollback `upstatus-356-beta1` v1, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`.
- No schema migration, data cleanup, Storage migration, log deletion, new topic, trigger, project or polling loop is part of 3.6.1.
- Last supplied quota snapshot for Production Log Ingestion was 1.52 GB / 1 GB (152%) on 2026-12-02. It is not a live meter. Never claim quota recovery without a current dashboard reading.

# UpStatus agent instructions

**Entry point for every AI-assisted UpStatus task.** Before making changes:
1. Read `docs/UPSTATUS_RELEASE_PROTOCOL.md` completely.
2. Read `docs/UPSTATUS_NEW_CHAT_PROMPT.md` and follow its onboarding steps.
3. Inspect live GitHub and both Supabase projects. Never rely only on this file's snapshot.
4. Report the verified stable version, active beta/rollback versions, branches/commits, Production/Staging health, and current quota risk before implementation.
5. **Never deploy or test any beta in Production, including under a separate function slug.** All beta builds and beta data must stay in `UpStatus Staging` (`akbgmmpnnpwcwgcfrltw`). Production is reserved for the approved stable version only.
6. Preserve Supabase Free-plan resources. Do not create projects, paid upgrades, Supabase branches, tables, migrations, Realtime topics/subscriptions or polling loops without explicit architectural need. Avoid verbose logs, broad/repeated queries, high-frequency polling and unnecessary broadcasts.
7. Never delete Supabase-managed logs to try to reverse Log Ingestion: deleting retained history does not reverse bytes already ingested. Reduce future log generation instead. Never delete user data or historical application records without explicit authorization.
8. Never claim a blank chat automatically loaded repository context. The user must paste the new-chat prompt.

## Historical checkpoint: 3.6.0 rollout (2026-12-02)

- Current Production stable before this release: **3.5.9**, empty `preRelease`; official installer remains `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Production project: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf`, region `sa-east-1`, ACTIVE_HEALTHY.
- Production official function `upstatus`: v16 ACTIVE, embedded backend version **3.5.9**, source hash `e526e81a7e4f71052a79ad158f903f237c84cccef79b5f60a0043043b9fb08dd`.
- Production `public.messages` trigger `upstatus_messages_broadcast` is confirmed to emit `db_change` on topic `upstatus-live-6f5e7b31-3f8c-4d8f-ae5a-91c7b2d6e4f0`. The 3.5.9 Production userscript incorrectly subscribed to `upstatus-screen-share-live-3-1-1-beta10`; this mismatch explains why Realtime delivery was not instant. Do not alter the database trigger/topic. 3.6.0 corrects the generated Production userscript to subscribe to the existing topic.
- Current candidate branch: `release/3.6.0-realtime-and-private-repository-fix`; release manifest set to **3.6.0**. User explicitly requested the official 3.6.0 release in this conversation.
- The accepted Realtime-first implementation from PR #205 is merged to master. Staging comparison remains `upstatus-359-beta1` in project `akbgmmpnnpwcwgcfrltw`, ACTIVE v2, hash `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`, version **3.5.9-beta.1**, isolated topic `upstatus-screen-share-staging-live-v1`. Preserve it; do not deploy any beta to Production.
- Accepted rollback function `upstatus-356-beta1`: Production v1 ACTIVE, version **3.5.6-beta.1**, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Preserve it.
- The 3.5.9 private-repository visibility defect was caused by the admin GET query skipping creator filtering for private rows. 3.6.0 must return public items plus the current user's own private items in the All/Links views, and only the current user's private items in Personal. Ricardo may still manage other users' public items; private items remain creator-only, including against the repository-admin permission.
- No schema migration, table rebuild, data deletion, Storage cleanup, log deletion, additional Realtime topic/trigger, project, or polling loop is required.
- Quota risk: last supplied Production dashboard snapshot (2026-12-02) showed Log Ingestion **1.52 GB / 1 GB (152%)**, Egress 2.57 / 5 GB, Database 45 / 500 MB, Storage 0 / 1 GB, Log Query 1.62 / 100 GB. These are not a fresh live meter. Never claim the meter is back within quota without rechecking the dashboard.

## Security and persistent project rules

- Production custom-session auth uses opaque tokens hashed in `public.upstatus_sessions`, then resolves the server-side account row in `public.users`. It is not Supabase Auth.
- Ricardo's repository-admin permission is independent of the existing `implementation_admin` role. Only canonical Production `public.users.id=2` with `can_manage_all_repositories=true` is authorized; the DB constraint `users_repository_admin_identity_check` prevents any other persistent ID/name from carrying the flag. Lohan (id 1) and Guilherme (id 3) remain false.
- Backend Edge Function enforces administrator access for repository listing and cross-owner PATCH/DELETE. Never rely on displayed names, client-provided profile/role or UI visibility.
- Existing custom-session auth and the `implementation_admin` role behavior must remain unchanged.
- No schema migration, table rebuild, destructive data cleanup, Storage cleanup or log deletion is part of the 3.5.9 beta.
- Keep the release protocol as the authority for validation, deployment, rollback and quota guardrails.
