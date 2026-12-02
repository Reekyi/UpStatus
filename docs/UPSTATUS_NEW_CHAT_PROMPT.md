# UpStatus | New Chat Continuity Prompt

Before modifying anything, inspect GitHub and both Supabase projects live. Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md` first. Never trust stale snapshots.

## Current task: UpStatus 3.6.1-beta.2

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

## Current task: UpStatus 3.6.1-beta.1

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
