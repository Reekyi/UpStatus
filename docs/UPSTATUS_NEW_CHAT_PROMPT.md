# UpStatus | New Chat Continuity Prompt

Before modifying anything, inspect GitHub and both Supabase projects live. Read `AGENTS.md` and `docs/UPSTATUS_RELEASE_PROTOCOL.md` first. Do not trust stale snapshots.

## Current checkpoint — 2026-12-01
- Official stable version in the repository manifest: **3.5.6**, empty prerelease, official installer URL on `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Stable merge commit: `9d915000ea59def7d25d733de3def7b7d429f4a9`. Always verify live production deployment version/hash and installer before reporting official rollout complete.
- Accepted beta rollback reference: Production `upstatus-356-beta1` v1 ACTIVE, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Preserve it.
- Production project: `mvjqunhjxkbfcrxkjtgf`. Staging project: `akbgmmpnnpwcwgcfrltw`. Do not create projects or unnecessary Supabase branches.
- Production migration `20261201205731_add_repository_admin_permission` has been applied. Ricardo's canonical user ID is 2; only this account has `can_manage_all_repositories=true`. Lohan id 1, Guilherme id 3 and others are false. A database CHECK constraint limits the flag to id 2/name Ricardo.
- UpStatus custom auth uses hashed bearer tokens in `public.upstatus_sessions`, resolved to trusted `public.users` accounts. It does not use Supabase Auth.
- Repository admin permission is separate from `implementation_admin`. Server-side Edge Function checks identity and permission for cross-owner list/edit/delete. UI buttons only reflect the server decision. Never trust displayed name, editable profile or client token metadata.
- CI validation passed for final pre-merge PR head on runs `46743871542` and `46743858377`. The filename of the migration was then aligned to actual remote version; this was a filename-only change after merge.
- Authenticated real-user PATCH/DELETE tests must still be performed with member sessions before claiming full end-to-end acceptance.
- Current Supabase Free quota telemetry is unavailable. Historical Log Ingestion 53% on 2026-11-27 is not live data.

Continue the outstanding verification steps from the latest repository/runtime state. Preserve background-session behavior, Sale Smartly account-identity protection, update flow, shared team data, and all existing optimizations. Never reconstruct the project from scratch.
