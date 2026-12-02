# UpStatus

## AI agent / new-chat onboarding

For every new AI-assisted task, first read [`AGENTS.md`](AGENTS.md), then [`docs/UPSTATUS_RELEASE_PROTOCOL.md`](docs/UPSTATUS_RELEASE_PROTOCOL.md). When starting a fresh ChatGPT conversation, paste [`docs/UPSTATUS_NEW_CHAT_PROMPT.md`](docs/UPSTATUS_NEW_CHAT_PROMPT.md) as the first message. The prompt requires live GitHub and Supabase inspection before work begins. Repository files cannot automatically force a blank ChatGPT conversation to load them.

## Current release checkpoint

- Official stable: **3.5.7**, merge commit `9d915000ea59def7d25d733de3def7b7d429f4a9`; release manifest has an empty prerelease suffix.
- Official installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Production target: Supabase project `mvjqunhjxkbfcrxkjtgf`, Edge Function `upstatus`. The 3.5.7 source is merged to `master`; verify live deployment health and installer metadata before declaring rollout complete.
- Accepted source beta: `3.5.7-beta.1`, retained separately as `upstatus-356-beta1` v1 ACTIVE for rollback. This beta function must not be repurposed as the official stable endpoint.
- The release includes the authenticated background Worker heartbeat and resume recovery, existing wrong-account protection, 90-second presence tolerance, and the prior aggregate request ceiling of up to 12 `/api/status` calls/minute/client.
- The dedicated repository-admin permission is independent of `implementation_admin`: only Production `public.users.id=2` (Ricardo) may have `can_manage_all_repositories=true`. Backend authorization controls private repository reads and cross-owner edit/delete; UI visibility is not the security boundary.
- Production migration `20261201205731_add_repository_admin_permission` was applied; user records verified: Ricardo true; Lohan, Guilherme and other users false.
- Current Supabase Free quota telemetry is not available via the connector. The last supplied Log Ingestion snapshot was 53% on 2026-11-27 and is historical, not live.

## Supabase environments

- Production: `upstatus-normal`, project ref `mvjqunhjxkbfcrxkjtgf`.
- Staging: project ref `akbgmmpnnpwcwgcfrltw`, kept separate and not changed during this stable promotion.
