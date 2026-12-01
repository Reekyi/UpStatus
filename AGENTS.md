# UpStatus agent instructions

**Entry point for every AI-assisted UpStatus task.** Before making changes:
1. Read `docs/UPSTATUS_RELEASE_PROTOCOL.md` completely.
2. Read `docs/UPSTATUS_NEW_CHAT_PROMPT.md` and follow its onboarding steps.
3. Inspect live GitHub and both Supabase projects. Never rely only on this file's snapshot.
4. Report the verified stable version, beta rollback version, branches/commits, Production/Staging health, and quota risk before implementation.
5. Never deploy an unapproved beta to official Production `upstatus` or the stable installer. A Production-project beta slug is allowed only when Ricardo explicitly authorized live-team interoperability.
6. Preserve Supabase Free-plan resources. Current monthly quota telemetry is not available; historical Log Ingestion at 53% on 2026-11-27 is not a live reading. Avoid verbose logs, repeated broad queries, unnecessary polling, new subscriptions, extra projects, and schema changes without architectural review.
7. Never claim a blank chat automatically loaded repository context. The user must paste the new-chat prompt.

## Current verified release checkpoint (2026-12-01)

- Stable manifest: **3.5.6**, empty `preRelease`, official installer on the Production `upstatus` slug.
- Stable source merge commit: `9d915000ea59def7d25d733de3def7b7d429f4a9`. Confirm live production function health, source hash and installer metadata before asserting deployment complete.
- Accepted beta rollback reference: Production `upstatus-356-beta1` v1 ACTIVE, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Do not delete or overwrite it.
- Existing stable Production function before 3.5.6 promotion: `upstatus` v10 ACTIVE, hash `1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f`. This is the rollback baseline.
- Ricardo manually accepted beta 3.5.6-beta.1 after testing cross-user remote status synchronization while a Sale Smartly tab was backgrounded. Chrome freezing/device sleep can still suspend Workers and the native Sale Smartly websocket; never spoof presence.
- Production custom-session auth uses opaque tokens hashed in `public.upstatus_sessions`, then resolves a server-side account row in `public.users`. It is not Supabase Auth.
- Ricardo's repository admin permission is independent of the existing `implementation_admin` role. Only `public.users.id=2` with `can_manage_all_repositories=true` is authorized; DB constraint `users_repository_admin_identity_check` prevents any other persistent ID/name from carrying the flag. Lohan (id 1) and Guilherme (id 3) remain false. The flag is set by migration `20261201205731_add_repository_admin_permission`.
- Backend Edge Function enforces administrator access for repository listing and cross-owner PATCH/DELETE; the client UI only reflects the authenticated server response. Never rely on a displayed name or client-provided profile/role.
- The `implementation_admin` role remains unchanged for legacy capabilities such as history access. Do not conflate it with repository administration.
- Current Free quota telemetry cannot be retrieved. The last known Log Ingestion snapshot of 53% from 2026-11-27 is historical, not current.

The release protocol is authoritative for procedures, validation, rollback and quota guardrails.
