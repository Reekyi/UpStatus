# UpStatus

## Versão oficial atual: 3.6.1 (2026-12-02)

- Production: projeto `mvjqunhjxkbfcrxkjtgf`, função oficial `upstatus` v18 ACTIVE, versão `3.6.1`, região `sa-east-1`, source hash `6a266dd71a263914bbdefefe74a116933c00af054f225c9102e1a16ca984c20c`.
- Instalador oficial: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`. Smoke check em 2026-12-02: `/health` e `/api/update-info` retornam `3.6.1`; o userscript servido informa `@version 3.6.1`, namespace `upseller` e URL oficial.
- O release estável 3.6.1 promove o código aprovado na beta 3.6.1-beta.3, renderizado para o ambiente Production. Usa namespace `upseller`, o prefixo de armazenamento estável e o tópico Realtime já existente da Production.
- O chat é Realtime-first, com recuperação após reconexão e fallback de 15 segundos somente durante desconexão. Chamadas da Edge Function são fixadas em `sa-east-1`, mesma região do banco.
- O favicon mostra o contador de não lidas em tamanho maior, preserva a marca original e restaura o ícone quando o contador zera. O botão flutuante mantém o halo vermelho; áudio de @menção e proteção de leitura em aba oculta foram preservados.
- Staging permanece isolado no projeto `akbgmmpnnpwcwgcfrltw`, função `upstatus-361-beta1`, versão `3.6.1-beta.3`. Não compartilha mensagens, usuários, perfis, repositórios ou Storage com Production.
- Rollback preservado: função Production `upstatus-356-beta1`, versão `3.5.6-beta.1`. Comparação Staging preservada: `upstatus-359-beta1`, versão `3.5.9-beta.1`.
- A promoção não exige migração, alteração de schema, novo trigger/tópico, cópia de dados, exclusão de dados ou criação de recursos Supabase.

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

## AI agent / new-chat onboarding

For every new AI-assisted task, first read `AGENTS.md`, then `docs/UPSTATUS_RELEASE_PROTOCOL.md`. When starting a fresh ChatGPT conversation, paste `docs/UPSTATUS_NEW_CHAT_PROMPT.md` as the first message. Repository files are not automatically loaded into a blank conversation.

## Historical checkpoint before the 3.6.0/3.6.1 releases (superseded)

- At this historical checkpoint, the former stable was **3.5.8**. It has been superseded by official stable **3.6.1** above.
- Stable installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Latest observed master commit: `3b86f4ac199a0da5c08e6ec4644cb3ef49207d69`.
- Accepted rollback reference: Production function `upstatus-356-beta1` v1 ACTIVE, `3.5.6-beta.1`. Preserve it.
- Historical candidate at that time: **3.5.9-beta.1**, branch `beta/3.5.9-beta.1-realtime-first-chat-log-budget`, Draft PR #205. The build and deployment target is Staging only: project `akbgmmpnnpwcwgcfrltw`, function `upstatus-359-beta1`, Realtime topic `upstatus-screen-share-staging-live-v1`. Intended installer URL: `https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-359-beta1/upstatus.user.js`. Latest PR head `32d0b8c5880e9eae9c0edaabaa0520ec3ce11f03` passed GitHub Actions run #2677 (`validate`, success). Staging function is ACTIVE v2, SHA `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`; `/health`, `/api/update-info` and served userscript metadata are verified. Staging Ricardo has a configured password; Lohan/Guilherme need first-time Staging password setup. Manual browser testing remains pending. Never deploy or test a beta in Production. The accidental Production slug is an inert HTTP 410 stub and must not be used.
- Production project: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf` (stable only). Staging project: `UpStatus Staging`, ref `akbgmmpnnpwcwgcfrltw` (beta-only). Both were ACTIVE_HEALTHY at the last check. Important: Staging beta use does not reduce Production's 3.5.8 Log Ingestion; Production reduction starts only after Ricardo approves a stable promotion.

## Historical 3.5.9 objectives (later promoted into stable releases)

1. Make team-chat delivery Realtime-first. The existing database trigger already broadcasts committed message changes through the current Realtime channel. Remove constant chat polling while connected; retain a 15-second safety poll only while disconnected, then recover missed messages on reconnect/focus.
2. Reduce avoidable backend requests and future Log Ingestion. Stop unconditional five-second remote-command polling while Realtime is connected. Preserve an offline fallback and all existing status/heartbeat behavior.
3. Bound browser memory to the newest 1,000 persisted chat messages while retaining optimistic messages and pending uploads. Do not truncate or delete server-side chat history.
4. Reuse the existing Realtime topic and database schema. No new project, database table, migration, or log-deletion step is required.

## Supabase quota snapshot (2026-12-02)

Production dashboard, current billing cycle:
- Log Ingestion: **1.52 GB / 1 GB (152%)**.
- Egress: 2.57 GB / 5 GB.
- Database: 45 MB / 500 MB.
- File Storage: 0 / 1 GB.
- Log Query: 1.62 GB / 100 GB.

The last 24-hour log analysis traced a major share of the repeated records to 3-second chat polling and five repeated database queries inside each fast chat response. Removing old log history cannot reverse bytes already ingested. The fix must reduce future log generation; verify the dashboard again after normal beta use. Do not claim the quota is back under limit until a live dashboard check confirms it.

## Supabase environments

- Production: `upstatus-normal`, `mvjqunhjxkbfcrxkjtgf`.
- Staging: `UpStatus Staging`, `akbgmmpnnpwcwgcfrltw`.
- Do not create paid upgrades, projects, branches, schema changes or additional Realtime topics without explicit approval.
