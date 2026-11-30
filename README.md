# UpStatus

## AI agent / new-chat onboarding

For every new AI-assisted task, first read [`AGENTS.md`](AGENTS.md), then [`docs/UPSTATUS_RELEASE_PROTOCOL.md`](docs/UPSTATUS_RELEASE_PROTOCOL.md). When starting a fresh ChatGPT conversation, paste [`docs/UPSTATUS_NEW_CHAT_PROMPT.md`](docs/UPSTATUS_NEW_CHAT_PROMPT.md) as the first message. The prompt requires live GitHub and Supabase inspection before work begins. Repository files cannot automatically force a blank ChatGPT conversation to load them.

## Current release checkpoint

- Candidate 3.5.4-beta.5 is deployed to isolated runtime `upstatus-354-beta5` v1 ACTIVE (hash `418926e5c455e6d56100f6b5ca73b216acfbb665bda2150bfb67ca0f60381c69`). It adds the internal team-chat text repository button + Shift+X and optional waiting-screen caption reset when removing custom artwork. GitHub Actions #2437 passed; manual browser acceptance remains pending.

- New candidate under development: **3.5.4-beta.5**, branch `beta/3.5.4-beta.5-team-chat-repository`. It adds the existing text/link repository to the UpStatus internal team chat (separate from the media-library folder button), with `Shift+X` shortcut. Not deployed or accepted yet; stable 3.5.3 is unchanged.

- Current official production version: **3.5.3**, runtime verified on 2026-11-30; production Edge Function `upstatus` deployment v8, ACTIVE.
- Superseded candidate: 3.5.4-beta.1, branch beta/3.5.4-beta.1-agenda-automation-permissions, retained as separate live-data function upstatus-354-beta1 (v1 ACTIVE). It did not resolve the light-theme visibility defect because a higher-specificity CSS rule overrode the `.hidden` state.
- Beta 3.5.4-beta.2: Ricardo confirmou que a correção visual do Modo Claro funcionou. Runtime de comparação preservado em upstatus-354-beta2 v2 ACTIVE; não sobrescrever nem promover. A restauração da fila do Aulão às 17h ainda aguarda teste manual.
- Candidata atual para teste: 3.5.4-beta.3, branch beta/3.5.4-beta.3-agenda-reason-chat-library; PR #194 Draft, validação #2415 passou. Runtime upstatus-354-beta3 v1 ACTIVE, hash fd6174adf2f1cefa2b8810205ba412099af33957af488fe4a828a755da291945. Instalador: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta3/upstatus.user.js. Corrige motivo do Aulão para Em aula aberta e adiciona biblioteca de mensagens/links no chat nativo. Tabela upstatus_saved_items com RLS e grants exclusivos para service_role. Testes no navegador ainda pendentes.
- Stable 3.5.3 includes Sale Smartly native status synchronization, the official live team agenda, corrected API routing to upstatus, and viewport-responsive agenda layout. The 3.5.4 beta cycle adds open team editing for training/Aulão, Ricardo's cross-member lunch administration, and explicit failure tracking/retry for native Sale Smartly agenda transitions.
- Legacy `3.5.1-beta.2` function `upstatus-351-test` remains ACTIVE for traceability. The accepted 3.5.3 beta used namespace `upseller-test` and local prefix `upstatus_353_beta2_`.
- Existing production Beta 5 `upstatus-test` remains ACTIVE at deployment v4, `3.5.0-beta.5`. It is not overwritten.
- The official 3.5.3 installer is `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`. Installations from 3.4.7 onward are covered by updater version-comparison regression tests.
- Beta 3.5.4-beta.1 attempted to hide inactive floating call controls but left the voice-room action buttons visible in light mode. Beta 3.5.4-beta.2 corrected the CSS cascade by applying visual display rules only to controls without `.hidden`; Ricardo confirmed this visual fix works. Agenda restoration at 17h still needs manual confirmation in Beta 3.5.4-beta.3.
- This checkpoint was verified against GitHub and the production runtime on 2026-11-30.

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
