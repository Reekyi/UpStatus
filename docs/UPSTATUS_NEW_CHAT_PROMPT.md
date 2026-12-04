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

# UpStatus | New Chat Continuity Prompt

## Current beta candidate: 3.6.2-beta.2 (Staging-only; browser visual test pending)

- Branch `beta/3.6.2-beta.2-voice-control-order`; GitHub Draft PR #209; Actions validation run #2775 passed.
- Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-362-beta2`, ACTIVE v1, source hash `7a5aa3cde1a07b70a81b9c078eddd8caa79e68bebec59f8bc7210bed841b7058`.
- Installer: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-362-beta2/upstatus.user.js`. `/health`, `/api/update-info` and served userscript metadata have been verified as `3.6.2-beta.2`.
- Purpose: make the gear appear immediately before the red hang-up button in the minimized/floating call controls. The change is scoped to `.up-voice-control-bubble`; no change to the expanded panel or call/media logic.
- Beta.2 removes the old beta.1 order-style element, enforces LTR row flex ordering, and moves the existing gear DOM node before the existing hang-up node. Existing click handlers remain attached.
- Beta.1 remains available and unchanged at `upstatus-362-beta1` v9, hash `1e42645c7a408ac12ebfd68ccc69624961569083a9752737a34d9575cd54c972`.
- Saved device choices and call coordination remain compatible: keep the existing beta.1 local storage prefix and ringtone keys.
- The likely reason earlier position changes were not observed is that repeated deployments reused the same userscript metadata version `3.6.2-beta.1`; a userscript manager may have continued running a cached install. This cannot be confirmed until the local installed script is checked. The beta.2 version/URL are unique.
- Production stable 3.6.1 remains unchanged. No DB/schema, RLS, trigger, Realtime, Storage or user-data changes. **Do not call this resolved until Ricardo visually confirms the gear is immediately left of hang-up in maximized/minimized mode.**

## Current release: official stable 3.6.1 (2026-12-02)

- Current stable target: Production project `mvjqunhjxkbfcrxkjtgf`, official function `upstatus` v18 ACTIVE, backend `3.6.1`, source hash `6a266dd71a263914bbdefefe74a116933c00af054f225c9102e1a16ca984c20c`, region `sa-east-1`.
- Runtime verification passed: `/health` and `/api/update-info` return `3.6.1`; the official userscript serves metadata `@version 3.6.1`, namespace `upseller` and the Production update/download URL.
- Official installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Staging candidate approved by Ricardo: `3.6.1-beta.3`, function `upstatus-361-beta1` in project `akbgmmpnnpwcwgcfrltw`. Keep it isolated and unchanged for comparison.
- The stable artifact is generated from the same candidate templates but rendered with Production's function URL, publishable key, Realtime topic, `upseller` namespace, stable storage prefix and Production-side server authorization. Do not deploy the beta artifact itself.
- Chat is Realtime-first with reconnect catch-up and a 15-second safety fallback only while disconnected. Production Edge Function requests use `forceFunctionRegion=sa-east-1` to match the database.
- Favicon unread count uses larger white text in a 64x64 red badge; the original icon is a subtle watermark and restores at zero. Main launcher red halo, @mention audio and hidden-tab read guard are retained.
- Keep Production and Staging data stores separate. Do not copy users/messages/repository data, alter schema or triggers, create Realtime topics/subscriptions, add polling, or delete logs/data.
- Preserve Staging comparison `upstatus-359-beta1` (3.5.9-beta.1) and Production rollback `upstatus-356-beta1` (3.5.6-beta.1).
- Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md`; inspect current GitHub and both Supabase projects live before further modifications. The last supplied Production Log Ingestion snapshot was 1.52 GB / 1 GB (152%), but it is not a live meter.

## Historical candidate notes

Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md` first, then inspect current GitHub and both Supabase projects before making changes.

## Historical candidate checkpoint: UpStatus 3.6.1-beta.3

- Candidate branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`.
- Staging only: project `akbgmmpnnpwcwgcfrltw`, function `upstatus-361-beta1`.
- Installer: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-361-beta1/upstatus.user.js`.
- Stable Production 3.6.0 remains unchanged in project `mvjqunhjxkbfcrxkjtgf`, function `upstatus`.
- Both projects use `sa-east-1`. Earlier Production client code forced Edge Function calls to `us-west-2`, which added cross-region latency to database-heavy requests. Candidate builds now target `sa-east-1` for both environments.

## Beta.3 change
The favicon uses a 64x64 red canvas with larger white counts: 48 SVG units for `99+`, 54 for two digits, 58 for one digit. Text fills most of the icon with a dark outline; the original Sale Smartly favicon remains as a faint watermark and returns at zero unread.

## Architecture
Same GitHub source repository, with versioned branches/builds; separate Supabase Production and Staging projects/databases. Chat, users, saved repository items, profiles and Storage do not sync. This separation protects Production during beta testing. To test realistic data volumes, use a sanitized Staging snapshot, not shared Production writes.

## Guardrails
No Production deploy until manual acceptance and explicit approval. No schema changes, migrations, trigger/topic/subscription additions, data cleanup or new polling. Preserve Staging 3.5.9 comparison and Production 3.5.6 rollback. Test chat latency, unread counter readability, read acknowledgement, hidden-tab behavior, reconnect recovery and mention audio with Ricardo, Lohan and Guilherme.


Before modifying anything, inspect GitHub and both Supabase projects live. Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md` first. Never trust stale snapshots.

## Historical candidate checkpoint: UpStatus 3.6.1-beta.2

- Candidate branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`.
- Deploy only to Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-361-beta1`.
- Installer: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-361-beta1/upstatus.user.js`.
- Stable Production 3.6.0 remains unchanged in project `mvjqunhjxkbfcrxkjtgf`, function `upstatus`.
- Both Supabase projects use region `sa-east-1`. Production userscript previously forced all official API calls to `us-west-2`; beta.2 fixes the candidate production build and Staging build to use the database's own region, `sa-east-1`.

## Changes in beta.2

- Larger high-contrast favicon counter, sized for a 16px browser tab; the original Sale Smartly favicon remains as a subtle watermark and restores at zero unread.
- Database-co-located Edge Function routing for both Production and Staging: `forceFunctionRegion=sa-east-1`.
- Preserve Realtime-first chat, existing broadcast topics, current mention audio, hidden-tab read guard, message deduplication and auth/privacy behavior.
- Production regional code is only a candidate source change; do not deploy Production without explicit stable approval.

## Separation and safety

- GitHub source is one repository with branches, but Supabase Production and Staging are separate projects/databases. Users, chat messages, repository rows, profiles and Storage objects do not sync between projects.
- Do not point the beta at Production data or share the production chat topic while testing writes. Use a deliberate, sanitized data mirror if representative Staging data is needed.
- No schema changes, migrations, triggers, additional Realtime subscriptions or polling loops.
- Preserve Staging 3.5.9 and Production 3.5.6 rollback functions.
- Manual tests by Ricardo, Lohan and Guilherme are required for chat latency, multi-user delivery, notifications, read acknowledgements, reconnect recovery and @mention audio.



Before modifying anything, inspect GitHub and both Supabase projects live. Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md` first. Never trust stale snapshots or assume files from earlier chats are loaded automatically.

## Historical candidate checkpoint: UpStatus 3.6.1-beta.1

- Candidate branch: `beta/3.6.1-beta.1-realtime-favicon-alert-2`.
- Target: deploy only to Staging project `akbgmmpnnpwcwgcfrltw`, function `upstatus-361-beta1`.
- Candidate installer: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-361-beta1/upstatus.user.js`.
- Stable Production 3.6.0 remains unchanged on project `mvjqunhjxkbfcrxkjtgf`, function `upstatus`.
- Preserve Production rollback `upstatus-356-beta1` and Staging comparison `upstatus-359-beta1` (3.5.9-beta.1).

## Architecture and changes

- Reuse the existing Staging database trigger and `db_change` broadcast on `upstatus-screen-share-staging-live-v1`. Do not introduce extra channel subscriptions or DB schema changes.
- The current 3.6.0 source already has Realtime-first chat, reconnect catch-up, disconnected-only safety fallback, and message deduplication.
- Fix favicon badge wiring: the current stable source passed zero to the favicon renderer. Show the original Sale Smartly favicon on a red alert background, a white counter capped at `99+`, and a gentle low-frequency pulse.
- Use the same unread state for the main floating UpStatus launcher and add only a soft red halo behind the existing icon.
- Do not acknowledge messages as read when the Sale Smartly document/browser tab is hidden. Clear the count after the existing read endpoint succeeds while the team chat is actually visible.
- Preserve the existing @mention audio, user identity checks, custom-session auth, 3.6.0 private-repository isolation, permissions and all other functionality.

## Release guardrails

- No beta deployment to Production, including separate function slugs.
- Do not alter the database, create migrations/tables/topics/triggers/projects/branches, delete data/storage/logs, or add polling.
- Preserve the prior beta and rollback function hashes.
- After Staging deploy, verify `/health`, `/api/update-info` and the served userscript metadata. GitHub Actions validation and syntax checks must pass.
- Manual browser acceptance by Ricardo, Lohan and Guilherme is required for simultaneous-message latency, unread counters, read acknowledgements, reconnect recovery, favicon restoration, floating halo and @mention audio. Do not claim live browser verification without actually completing it.

Continue from the current live branch, PR and function status. Keep the candidate Draft/unapproved until the manual acceptance is recorded.
