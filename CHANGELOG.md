## 3.6.2-beta.5 tools icon refinement (2026-12-04)

- Replaces the main UpStatus tools-menu wrench icon with a horizontal sliders icon, retaining the “Ferramentas” label, button dimensions, styling and menu behavior.
- The voice-call audio settings gear remains unchanged. Audio diagnostics remain removed from beta.4.
- Staging-only beta.5; beta.1 through beta.4 preserved. Production 3.6.1 untouched.

## 3.6.2-beta.4 tools menu refinement (2026-12-04)

- Replaces the main UpStatus header gear with the existing tools/wrench icon and changes its tooltip and accessible label to “Ferramentas”. The separate gear inside the voice-call controls remains unchanged for audio-device settings.
- Removes “Diagnóstico de Áudio” from the tools menu and removes its dedicated panel, microphone/speaker test routines, report generation and event handlers. Independent voice-call audio-device settings and device controls are preserved.
- No other menu items or call behavior changed. Staging-only beta.4; Production 3.6.1 remains untouched.

## 3.6.2-beta.3 voice-call card button order (2026-12-04)

- Corrects the actual `.up-voice-actions` row shown in the Chat de Voz card: the existing audio-settings gear is moved immediately before the existing hang-up button. Hang-up remains last.
- The beta.2 correction targeted the separate floating `.up-voice-control-bubble`, which is not the row shown in Ricardo's screenshot. Beta.3 targets the correct container and preserves all other buttons and their event handlers.
- A small MutationObserver reapplies the same two-node ordering if the call controls are re-rendered. No call logic, device logic, CSS styling, expanded/floating controls or Production code is changed.
- Published only to the separate Staging function `upstatus-362-beta3`; beta.1 and beta.2 remain available.

## 3.6.2-beta.2 call-control order (2026-12-04)

- Corrects the minimized/floating voice-control bubble so the audio-settings gear is immediately before the red hang-up button and hang-up is last.
- Uses a dedicated beta.2 style identifier, removes the legacy beta.1 order style, enforces left-to-right flex ordering, and repairs the existing gear/leave DOM sequence without recreating either button or its event handlers.
- The correction is scoped only to `.up-voice-control-bubble`; the expanded call panel, call signaling, microphone/audio routing, screen-sharing flow and device-settings behavior are unchanged.
- Publishes under the separate Staging function `upstatus-362-beta2`. Beta.1 remains available for comparison/rollback; the isolated beta storage and ringtone coordination keys are preserved.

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

## 2026-12-02

### 3.6.2-beta.1 (Staging candidate)

- Adds audio-device settings to the existing team voice room in expanded and minimized call controls.
- Visual refinement: both call controls use the same filled gear as the main settings button, sized consistently at 17×17px in light and dark themes.
- Lets users select a microphone and switch it during an active call using WebRTC `replaceTrack`, without leaving or restarting the room.
- Adds output-device selection for received voice audio where `HTMLMediaElement.setSinkId` is supported; unsupported browsers keep the system default.
- Adds a local microphone loopback test with a live input meter. Test audio plays only to the current user and is not attached to team peer connections. Headphones are recommended to avoid feedback.
- The panel supports dark and light themes. It requests audio input only; no webcam/camera capture is added. Existing screen sharing, signaling, mute/speaker mute, hang-up, presence and reconnection remain unchanged.
- Uses a dedicated Staging function, updater route and isolated userscript storage/ringtone keys. Production 3.6.1 and Staging 3.6.1-beta.3 remain unchanged. No schema, migration, Realtime topic/trigger/subscription, polling or Storage change is included.

## 2026-12-02

### 3.6.1 (versão oficial)

- Promove a implementação validada na beta 3.6.1-beta.3 para a instalação oficial, mantendo o mesmo código funcional no artefato estável.
- Mantém o chat da equipe orientado por Supabase Realtime: entrega por evento enquanto conectado, recuperação após reconexão e fallback de segurança somente quando o Realtime está indisponível.
- Corrige o roteamento regional do cliente oficial para executar as Edge Function calls em `sa-east-1`, junto ao banco de dados, removendo o desvio anterior para `us-west-2`.
- Amplia o contador de mensagens não lidas no favicon para ficar legível na aba de 16px; preserva o favicon original como marca-d'água e o restaura quando não há mensagens pendentes.
- Mantém o halo vermelho de notificação no botão flutuante, o som de @menção e a proteção que impede marcar mensagens como lidas com a aba oculta.
- Nenhuma migração, alteração de tabela, trigger ou tópico Realtime, exclusão de dados ou sincronização entre Production e Staging faz parte desta versão.


### 3.6.1-beta.3 (Staging candidate)

- Increases favicon counter size again after a 16px rendering check: `99+` uses 48 SVG units, two-digit counts use 54, and one digit uses 58. The text stretches to the available width with a dark outline for contrast. The original favicon remains as a faint watermark and returns in full at zero unread.
- Keeps beta.2's database-co-located regional routing: both Production and Staging builds invoke their UpStatus Edge Functions in `sa-east-1`.
- No Production deployment, database change, trigger/topic/subscription change, or data synchronization is included.

### 3.6.1-beta.2 (Staging candidate)

- Reworks the favicon alert for actual 16px browser tabs: the unread count now fills the 64px source SVG, uses stronger contrast and larger type, and keeps the original Sale Smartly favicon as a subtle watermark. The original favicon is restored when unread reaches zero.
- Fixes a Production-only regional routing mistake. The previous userscript explicitly sent every official `upstatus` Edge Function request to `us-west-2` (Oregon), while the Production database is in `sa-east-1` (São Paulo). Both the Production and Staging UpStatus functions are now configured to execute in `sa-east-1`, matching their database region.
- Preserves the Realtime-first chat, existing Staging broadcast topic, mention audio, hidden-tab read guard, and all current auth/privacy behavior.
- This is a Staging candidate only. Production 3.6.0 has not been redeployed; the regional fix will take effect there only after an approved stable release is deployed.

### 3.6.1-beta.1 (Staging candidate)

- Keeps the existing database-triggered `db_change` Realtime broadcast as the primary message-delivery path; no new database trigger, Realtime topic, extra subscription, migration or polling loop.
- Corrects unread favicon state so the original Sale Smartly favicon remains visible over a red alert background with a white live counter (capped at `99+`) and a gentle pulse. Zero unread messages restores the captured original favicon.
- Synchronizes the main floating UpStatus button with the same unread state using a soft red halo behind the original button, without recoloring its icon or border.
- Prevents hidden browser tabs from automatically acknowledging chat messages as read. Read state is cleared after the existing read endpoint succeeds while the team chat is actually visible.
- Preserves the existing `@mention` audio alert, message deduplication, chronological ordering, optimistic send reconciliation, 15-second disconnected-only recovery, and all existing auth/privacy behavior.
- Beta namespace/storage/update route are isolated from Production and the existing 3.5.9-beta.1 Staging comparison. Stable 3.6.0 remains unchanged; no Production deploy is part of this candidate.

### 3.6.0 (official release)

- Restores instant team-chat delivery by subscribing the Production userscript to the exact Realtime broadcast topic used by the existing `public.messages` trigger.
- Keeps the Realtime-first delivery behavior from the tested 3.5.9-beta.1 implementation: committed message broadcasts, reconnect catch-up, 15-second fallback only while disconnected, optimistic-send deduplication and bounded local chat cache.
- Fixes saved-repository privacy: private/personal items are returned only to their creator in every tab and for every role. Ricardo's repository-admin permission continues to allow cross-owner editing/deletion of public items, but no longer exposes another user's private entries.
- No database migration, new Realtime topic, trigger, table, project, or destructive data operation is required.
- Stable installer remains on the official `upstatus` function.


### 3.5.9-beta.1 (candidate; validation pending)

- Reworks incoming team-chat delivery around the existing database-triggered Supabase Realtime `db_change` event.
- Removes unconditional 3-second chat polling and unconditional 5-second remote-command polling while Realtime is healthy. A 15-second fallback remains only while disconnected; reconnect performs chat catch-up and remote-queue recovery.
- Adds Realtime typing events on the existing topic, with slower database reconciliation for compatibility with older clients.
- Bounds local chat memory to the newest 1,000 persisted messages while preserving optimistic sends and pending uploads. Adds reconciliation for a race where a DB Realtime insert arrives before the sender's HTTP response.
- Removes the redundant post-insert `chat_fast` broadcast; the existing database trigger already publishes the committed message.
- Production read-only 24-hour baseline: about 291.7k log records. High-volume chat routes aligned with polling: messages GET 29,750, messages HEAD 29,595, profiles GET 29,774, chat_reads GET 29,734 and typing GET 30,049. Function Edge logs included about 31.7k fast-chat calls and 16.1k remote-status requests.
- User dashboard snapshot (2026-12-02 current billing cycle): Log Ingestion 1.52 GB / 1 GB (152%). Already-metered historical ingestion cannot be reversed by deleting logs; this candidate reduces future requests/log events.
- No schema migration, data deletion, Storage cleanup, new Realtime topic, extra project or explicit request-level logging.
- Candidate branch: `beta/3.5.9-beta.1-realtime-first-chat-log-budget`; Draft PR #205. The candidate is being restricted to Staging only: project `akbgmmpnnpwcwgcfrltw`, function `upstatus-359-beta1`, topic `upstatus-screen-share-staging-live-v1`, Staging publishable key. Latest PR head `32d0b8c5880e9eae9c0edaabaa0520ec3ce11f03` passed GitHub Actions run #2677 (`validate`, success). Staging function `upstatus-359-beta1` is deployed ACTIVE v2 (SHA `91041bb9795d71f347d87fc290494440ca02014ca2c59dc379359b5359a203da`); health, update-info and served installer metadata were verified. A mistaken Production deployment was replaced by an inert HTTP 410 stub; stable 3.5.8 and official `upstatus` remain untouched. Manual Staging browser acceptance by Ricardo, Lohan and Guilherme is pending.

### 3.5.8 (stable)
- Presence heartbeat is gated by a live, identity-verified Sale Smartly user store, preventing a background worker from keeping a logged-out or unavailable Sale Smartly session online.
- Regular status polling no longer refreshes the heartbeat; presence expires based only on dedicated heartbeat acknowledgements.
- Remote queue changes are rejected server-side when the target member heartbeat is missing or expired, with a clear inactive-session message.
- Inactive team avatars are dimmed and desaturated; offline presence takes precedence over a recent chat-presence signal.
- Preserves background-tab activity while the authenticated Sale Smartly session remains open.

## 3.5.7 (2026-12-02, official stable release)

- Fixes repository noise: automatic link saving now runs only for links contained in a successfully persisted message in the UpStatus internal team chat.
- Removes automatic link capture from native Sale Smartly customer-chat composers, including Enter and send-button interception.
- Adds backend verification that the message ID belongs to the authenticated sender and is a text message; every submitted URL must also appear in that persisted message.
- Preserves public shared-link behavior for internal team-chat links, URL deduplication, title fallback, and the existing repository UI.
- No database migration, new table, polling loop, Realtime subscription, or Supabase project required.
- Stable 3.5.6 remains the rollback baseline; the accepted 3.5.6-beta.1 function remains preserved.

## 3.5.6 (2026-12-01, official stable release)

- Promotes the manually accepted 3.5.6-beta.1 background-session recovery into the official stable installer and Production Edge Function `upstatus`.
- Preserves the authenticated Web Worker presence heartbeat, resume recovery, Sale Smartly wrong-account identity guard, 90-second connected-state tolerance, and 180-second remote command acknowledgement window.
- Adds backend-enforced repository administration for Ricardo only. Production identity is tied to immutable `public.users.id=2` plus the dedicated `can_manage_all_repositories` database flag. Lohan, Guilherme and all other accounts remain false.
- Keeps existing `implementation_admin` role behavior unchanged.
- Keeps the dedicated Production `upstatus-356-beta1` function ACTIVE as a rollback/comparison reference.
- Production migration `20261201205731_add_repository_admin_permission` was applied and verified. No user data was deleted and no new Realtime subscription or project was created.

## 3.5.6-beta.1 (2026-12-01, accepted beta)
- Adds a Web Worker heartbeat for authenticated UpStatus presence and resume recovery for queued remote status commands when Sale Smartly is backgrounded.
- Uses a consistent 90-second connected-presence tolerance, preserves stable `client_version` telemetry on beta status confirmations, and allows 180 seconds for remote command acknowledgements.
- Keeps aggregate `/api/status` traffic at the previous ceiling of up to 12 requests/minute/client. Existing 5-second `/api/remote-status` polling remains unchanged.
- Deployed as Production function `upstatus-356-beta1` v1 ACTIVE, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`; retained for rollback.
- Ricardo manually accepted this beta after cross-user background-tab testing with the three team members. Browser freeze/device sleep can still suspend Workers and Sale Smartly's native websocket; presence is not spoofed.

## 3.5.6-beta.1 (2026-12-01, deployed beta candidate)

- Adds a Web Worker heartbeat for authenticated UpStatus presence and resume recovery for queued remote status commands when Sale Smartly is backgrounded.
- Uses a consistent 90-second connected-presence tolerance, preserves stable `client_version` telemetry on beta status confirmations, and allows 180 seconds for remote command acknowledgements, including transient network failures.
- Splits the previous up-to-12 `/api/status` requests/minute/client ceiling into six 10-second UI refreshes plus six 10-second Worker heartbeats. The existing 5-second `/api/remote-status` command poll is unchanged.
- Deployed as Production function `upstatus-356-beta1` v1 ACTIVE, source hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`; runtime health/update-info and isolated installer metadata verified. Official stable function remains `upstatus` v10, 3.5.5, unchanged.
- Candidate remains beta/Draft pending real browser acceptance by Ricardo, Lohan and Guilherme. Browser freeze/device sleep can suspend the Worker and Sale Smartly's native websocket; presence is not spoofed.

## 3.5.5 (2026-12-01, official stable release)

- Promotes the manually accepted 3.5.5-beta.2 candidate to the official stable channel.
- Aligns the Sale Smartly message/link repository shortcut to the live native return-arrow geometry, including computed dimensions, spacing, border, radius and shadow.
- Makes the shared text/link repository cache-first per user: previously loaded items render immediately, refresh occurs in the background, and Personal/Links filters run locally. The existing request cadence is reused; no additional polling loop is introduced.
- Restores live team status, teammate versions, avatars and shared repository access through the official upstatus function while preserving stable version telemetry for clients still on older stable builds.
- Includes the signed profile-photo upload correction and weekday automatic Away transition at 17:55 in Sao Paulo time.
- Production installer remains on the official upstatus slug. Beta comparison function upstatus-355-beta2 remains separately deployed and is not the stable update channel.
- No schema migration, table recreation, data deletion, bucket policy change, new Realtime subscription, or explicit per-request logging is part of this promotion.
- Stable promotion approved by Ricardo after manual browser acceptance on 2026-12-01. Runtime: Production upstatus v10 ACTIVE, verify_jwt=false, source hash 1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f. /health and /api/update-info returned 3.5.5; installer URL points to the official upstatus slug. PR #201 merged as bab6d536758975935346f34357fa4080887a7bd4; post-merge validation #2502 passed.

## 3.5.5-beta.2 (2026-12-01, live-team integration candidate)

### Corrections from Ricardo's beta review
- Sale Smartly repository shortcut now copies the actual computed width, height, minimum size, border, radius, padding, shadow, display and flex geometry of the adjacent return-arrow control instead of relying on hardcoded dimensions.
- Repository opens from a per-user Tampermonkey snapshot immediately, renders before profile hydration/network refresh, filters Personal/Links locally, and refreshes the shared snapshot in the background. Snapshot storage is capped at 100 entries per user; no extra polling loop is added.
- Beta uses the live Production database, Storage and existing Realtime channel through a dedicated `upstatus-355-beta2` Edge Function, restoring team status, avatars, repository items and teammate versions without modifying the official `upstatus` function.
- Beta `client_version` values are not written into the shared stable version field; the Beta client displays its own prerelease version locally while stable teammates retain their official reported version.
- Preserves the signed profile-photo upload correction and weekday Away transition at 17:55 Sao Paulo time from Beta1.

### Isolation and release status
- Candidate branch: `beta/3.5.5-beta.2-instant-library-toolbar-and-staging-sync`; PR #200 is Draft; GitHub Actions validation #2491 passed.
- Candidate runtime target: new function `upstatus-355-beta2` in Production project `mvjqunhjxkbfcrxkjtgf`. The official `upstatus` stable function v9 and its installer are not modified.
- No schema migration, table change, data deletion, bucket policy change, additional polling loop, extra Realtime subscription, or new explicit per-request logs.
- Beta1 is superseded because its Staging-only data silo prevented interoperability with stable team clients. Its existing Staging function/PR are retained for audit/rollback; it is not the current candidate.
- Deployment: `upstatus-355-beta2` v1 is ACTIVE in Production project `mvjqunhjxkbfcrxkjtgf`, `verify_jwt=false`, source hash `b5920c5fe99aef4bc52c39de75fbd5942603e19de7877626504b45c2af81839a`.
- Runtime smoke checks: `/health` and `/api/update-info` both returned `3.5.5-beta.2`; `/api/members` returned Ricardo, Lohan and Guilherme; unauthenticated `/api/me` correctly returned `authenticated:false`; installer metadata confirmed `@version 3.5.5-beta.2`, namespace `upseller-test`, and updater URL on the dedicated beta slug.
- Production stable `upstatus` remains v9 ACTIVE with unchanged source hash `8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609`. No migration, table mutation or changes to stable installer were made.
- GitHub Actions PR validation #2491 passed on commit `85346dabfaf7963331401e2f044e99d2f3ab29c4`; subsequent documentation-only commits also passed validation #2494 on `4dc0c68f80031c1f37b3d33efa08b1b8f7303a8a`. PR #200 remains Draft; manual browser acceptance is pending.
- Beta remains a prerelease candidate, not an official release. Stable promotion requires Ricardo's explicit approval.

## 3.5.5-beta.1 (2026-12-01, SUPERSEDED: Staging isolation)

### Corrections
- Fix profile-photo saving by adding the missing signed-upload endpoint for `profile-images` and aligning the final profile persistence contract.
- Match the native Sale Smartly chat repository shortcut to the adjacent back-arrow control: 34 × 34 px, 4 px radius and matching shadow.
- Move weekday Away/end-of-day from 18:00 to 17:55 in `America/Sao_Paulo` time.

### Isolation
- Beta uses the new `upstatus-355-beta1` function in existing Staging, with isolated userscript namespace, local storage prefix, Realtime topic and ringtone coordination.
- Production stable `upstatus` and its installer remain untouched. No migration, schema change, data deletion, bucket setting change, new polling loop or additional Realtime subscription.
- Staging deployment v1 of `upstatus-355-beta1` is ACTIVE (`verify_jwt=false`), source hash `eea6996254ae87ab91a1096836708fa95ec58ccbe6c6e1b2d13e023f522adccd`.
- Runtime `/health` and `/api/update-info` both confirmed `3.5.5-beta.1`; served installer metadata confirmed namespace `upseller-test` and the Staging URL. GitHub Actions PR validation #2487 / run `46657372769` passed on commit `68cd99068ddf16d270b77cf68d28348ba5c31d17`; PR #199 remains Draft.
- Beta1 was superseded by Beta2 because its isolated Staging database could not show live teammate status/version or the shared Production repository. It was not promoted and is not an official release.

## 3.5.4 (2026-11-30, official stable release)

### Biblioteca de textos e links
- Promove a biblioteca compartilhada do Chat da equipe, com abas Todos, Pessoal e Links, criação/edição/exclusão de mensagens e links, cópia e identificação dos autores.
- Links enviados no Chat interno da equipe são salvos como públicos. Links capturados em conversas nativas com clientes do Sale Smartly permanecem pessoais.
- Um link automático pessoal existente só é promovido a público quando a mesma URL é deliberadamente compartilhada no Chat interno.
- Os previews exibem título/favicon e destino compacto, mantendo a URL original para abrir/copiar. A consulta de metadados permanece no navegador e o backend não faz requisições externas para URLs fornecidas por usuários.

### Correções de interface e presença
- O Shift+X alterna a biblioteca: abre no primeiro acionamento e fecha no segundo, inclusive com foco na busca/editor.
- Corrige o alinhamento dos previews de links e as cores do botão de acesso e da pesquisa no modo claro.
- Recupera os dados reais de presença e os avatares da equipe ao usar a função oficial com o banco/Realtime de Production.
- Amplia o metadata `@connect` do Tampermonkey para domínios comuns, mantendo o curinga existente.

### Promoção e segurança
- Beta 3.5.4-beta.7 foi testada e aceita por Ricardo antes da promoção.
- PR #198 promove o código validado para `master`; a validação inclui regressões de toggle, tema claro, alinhamento, links públicos/privados por origem, status/perfis e compatibilidade do updater.
- A função de comparação `upstatus-354-beta7` permanece separada como referência; o instalador oficial continua sendo a função `upstatus`.
- Não foi aplicada migration nova, nem alterados RLS/grants, Storage, canais Realtime ou rotinas de polling. A tabela `public.upstatus_saved_items` já existe nos dois ambientes com as colunas esperadas.
- O salvamento automático adiciona apenas a gravação em lote dos links de mensagens: até cinco links por mensagem numa única chamada. Não adiciona log de sucesso ou nova assinatura Realtime.
- O consumo atual das cotas Supabase não pôde ser lido pelas ferramentas conectadas. Último snapshot histórico (27/11): Log Ingestion 53% (0,53/1 GB), Egress 11,2%, DB 7,6%, Storage 0%, Log Query 1,37%. Não tratar como leitura atual.
- Implantação oficial: Supabase Production upstatus v9 ACTIVE, verify_jwt=false, source hash 8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609. /health e /api/update-info retornam 3.5.4; /api/members mantém a allowlist Ricardo/Lohan/Guilherme; /api/me sem sessão retorna estado não autenticado.
- O GET público do instalador confirmou @version 3.5.4, namespace upseller e @updateURL na rota oficial. Instalador: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js
- PR #198 mesclada em master como 588de5dfb9317500877a656355452abbef0fa7d0; GitHub Actions master #2479 passou.
- A função separada Beta 7 upstatus-354-beta7 v2 ACTIVE permanece como referência de comparação/rollback com hash 9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a; a instalação oficial aponta somente para upstatus.
- O consumo atual das cotas Supabase não pôde ser lido. Último snapshot histórico (27/11): Log Ingestion 53% (0,53/1 GB), Egress 11,2%, DB 7,6%, Storage 0%, Log Query 1,37%. Não tratar como leitura atual. Nenhuma migration nova foi executada nesta promoção.

## 3.5.4-beta.7 (2026-11-30, accepted test candidate promoted to stable 3.5.4)

- Shift+X passa a alternar a biblioteca: a primeira combinação abre e a segunda fecha, inclusive quando o foco está na busca/editor do repositório. O listener de Escape é removido ao fechar.
- Corrige o alinhamento dos previews de links: o cartão deixa de aplicar uma segunda margem de 35px, acompanhando o alinhamento do conteúdo.
- Corrige o modo claro do botão do repositório no Chat da equipe e define explicitamente fundo branco, texto escuro e color-scheme claro para a busca.
- Links enviados no Chat interno da equipe são salvos como públicos. Links capturados nas conversas nativas com clientes do Sale Smartly continuam pessoais. Um link automático pessoal existente só é promovido a público quando a mesma URL é deliberadamente compartilhada no Chat interno. Itens manuais e demais itens pessoais não são modificados.
- Mantém a consulta de metadados no navegador. Acrescenta origens comuns aos metadados `@connect` e preserva `@connect *`; a concessão persistente de permissões continua sendo controlada pelo Tampermonkey, não pelo userscript.
- A comparação Beta 5/Beta 6 confirmou que as rotas de status/perfis e a lógica cliente de presença/avatares não foram removidas. O desaparecimento no Beta 6 é explicado pelo uso de Staging, que não contém as fotos e os dados de presença reais. Beta 7 conserva esses handlers e usa uma função de teste separada no projeto de Production para interoperar com os dados reais.
- Nenhuma migration nova, tabela, canal Realtime, polling adicional, Storage ou log de sucesso foi incluído. A tabela de repositório já existe no banco de Production com RLS.
- Branch beta/3.5.4-beta.7-library-toggle-public-links-live-roster; PR #198 merged into master as 588de5dfb9317500877a656355452abbef0fa7d0. GitHub Actions #2470 and #2473 passed before promotion; master validation #2479 passed.
- Função isolada `upstatus-354-beta7` implantada no projeto Production: deployment v2 ACTIVE, `verify_jwt=false`, hash `9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a`. O v2 limita links públicos ao chat interno da equipe; links capturados nas conversas nativas com clientes continuam pessoais por padrão. `/health` e `/api/update-info` confirmam `3.5.4-beta.7`; `/api/me` sem token retorna `authenticated:false`; o GET do instalador público foi verificado. Instalador: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta7/upstatus.user.js`.
- A implantação inicial Beta 7 ocorreu após autorização explícita de Ricardo. Naquele ponto, a função oficial upstatus v8 / 3.5.3 permaneceu intacta. Depois do aceite manual explícito de Ricardo, PR #198 promoveu o mesmo código para a versão estável 3.5.4, publicada em upstatus v9. Beta 6 continua ativa apenas em Staging.

## 3.5.4-beta.6 (2026-11-30, repository polish and automatic links)

- Corrige a paleta do repositório para acompanhar os temas claro/escuro do UpStatus, inclusive quando o tema muda com o modal aberto.
- Move Shift+X para um listener global da página autenticada do UpStatus. O atalho também abre o repositório na tela de espera, fora do Chat da equipe, e ignora outros campos editáveis e documentos sem foco.
- Mensagens enviadas no Chat da equipe agora salvam automaticamente até cinco links, somente depois de o servidor confirmar a criação da mensagem. Links enviados no chat nativo do Sale Smartly continuam sendo capturados.
- Os links mostram favicon, título da página quando acessível e fallback útil (por exemplo Google, Planilha Google ou Planilha DingTalk). A lista do repositório usa host/caminho compacto; abrir/copy continua usando a URL integral.
- A busca de título é feita no navegador, de forma anônima e sem query string/fragmento. O backend apenas sanitiza e persiste o título recebido; não faz fetch para URLs de usuário. Links automáticos continuam pessoais por padrão.
- Uma chamada em lote de até cinco links por mensagem substitui as chamadas individuais. Sem polling, Realtime novo, Storage, migrations de Production ou novos logs de sucesso.
- Branch beta/3.5.4-beta.6-library-polish-auto-links; PR #197 was closed as superseded by PR #198. GitHub Actions #2451 passed.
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

## 3.5.4-beta.3 (2026-11-30, agenda reason and Sale Smartly library)

### Agenda
- O responsável pelo Aulão continua em Ocupado das 15h às 17h, agora com o motivo correto: Em aula aberta.
- Treinamentos fixos continuam com o motivo Em treinamento. Se a mesma pessoa estiver no Aulão e em treinamento fixo ao mesmo tempo, Em aula aberta tem prioridade.
- Às 17h o evento termina e a reconciliação existente deve restaurar a fila. A restauração precisa de teste manual no navegador de Ricardo.

### Biblioteca no chat nativo do Sale Smartly
- Novo botão na barra superior da conversa nativa, inserido antes do botão de voltar/encerrar. Não é a janela do chat interno do UpStatus.
- Abas Todos (itens públicos e os próprios itens pessoais), Pessoal (itens privados do usuário atual) e Links.
- Mensagens usam título e conteúdo. Links usam título e endereço. O formulário não impõe limite artificial de caracteres ao conteúdo.
- Cada item identifica o criador por avatar/nome. Somente o autor pode editar, alternar entre público e pessoal ou excluir o próprio item.
- Links enviados pelo operador no compositor são detectados depois que o campo é limpo pelo envio e salvos automaticamente, com deduplicação por usuário e URL.
- Links capturados automaticamente começam como Pessoais por segurança: URLs enviados a clientes podem conter identificadores, parâmetros de pedido ou outros dados específicos. O autor pode editar e tornar o link público.
- A biblioteca busca itens quando aberta e pagina de 50 registros. Sem novo polling, tópico Realtime, Storage ou notificações de sucesso por request.

### Banco e segurança
- Nova tabela public.upstatus_saved_items com RLS habilitado. Privilégios removidos de PUBLIC, anon e authenticated; apenas service_role recebeu CRUD. A API da Edge Function aplica visibilidade e propriedade.
- Migration aplicada ao banco integrado mvjqunhjxkbfcrxkjtgf. A tabela tinha cerca de 48 KB e nenhum item ao ser criada.
- Sem alteração no userscript estável, função oficial upstatus ou runtime Beta 2. Beta 3 usa a função isolada upstatus-354-beta3.
- O campo não tem limite artificial no formulário, mas o armazenamento total segue sujeito ao limite de 500 MB do plano Free. Quota atual não pôde ser consultada; último snapshot de 27/11 é histórico e mostrava Log Ingestion em 53%.

### Estado da candidata
- Branch beta/3.5.4-beta.3-agenda-reason-chat-library; PR #194 está aberta como Draft. Runtime isolado upstatus-354-beta3 deployment v1 ACTIVE, hash fd6174adf2f1cefa2b8810205ba412099af33957af488fe4a828a755da291945. GitHub Actions run #2415 passou.
- Instalador beta: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta3/upstatus.user.js. /health e /api/update-info confirmam 3.5.4-beta.3; o cabeçalho servido confirma namespace upseller-test. Payload UTF-8 hexadecimal da função foi comparado byte-a-byte com a build esperada.
- Testes manuais pendentes: motivo do Aulão, retorno da fila às 17h, criar/copiar/editar mensagens, trocar visibilidade, avatares e captura apenas de links enviados pelo operador. Não prometer armazenamento infinito: não há limite artificial no formulário, mas existem limites técnicos do serviço e do banco.
## 3.5.4-beta.2 (2026-11-30, light-theme hidden-control correction)

### Corrigido
- Corrige a especificidade do CSS no Modo Claro: os estilos visuais dos botões de microfone, áudio recebido e compartilhamento agora só são aplicados quando o elemento não possui a classe `.hidden`.
- A regra anterior usava `display:inline-flex!important` sem respeitar `.hidden`, sobrepondo a ocultação definida pelo estado da chamada. Isso mantinha os botões de áudio e compartilhamento visíveis na sala vazia, apesar de o JavaScript marcá-los como ocultos.
- Preserva a aparência dos controles quando estão realmente disponíveis e mantém o comportamento do Modo Escuro.
- Adiciona regressões estáticas para impedir que os seletores do Modo Claro voltem a sobrepor o estado `.hidden`.

### Histórico da candidata anterior
- A 3.5.4-beta.1 não foi aceita como correção visual: ela ocultava a mini dock flutuante, mas não corrigia os seletores de estilo dos botões na barra de ações da sala de voz.
- As demais alterações de agenda e automação da beta anterior são mantidas nesta candidata para permitir novo teste integrado.
- Implantação de teste: função `upstatus-354-beta2`, v2 ACTIVE, hash `224eaf5cf0060f0a549954ec6b0f199ca015f9ad92be0f3b5d2a067d45bc738b`, no projeto existente de produção, sob rota isolada. GitHub Actions PR #193 run #2410 passou. `/health`, `/api/update-info` e o cabeçalho do instalador confirmaram 3.5.4-beta.2 e namespace `upseller-test`. A função oficial `upstatus` v8 e a Beta 1 `upstatus-354-beta1` v1 permaneceram inalteradas.
- Instalador beta: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-354-beta2/upstatus.user.js`. A implantação inicial v1 teve erro de codificação UTF-8 no empacotamento manual do userscript, impedindo a ativação. A função foi reimplantada como v2 com codificação UTF-8 correta e payload hexadecimal comparado byte-a-byte com a saída esperada.
- Ricardo confirmou que a correção visual do Modo Claro funcionou. O teste de restauração da fila às 17h continua pendente; as próximas correções de agenda e biblioteca seguem na 3.5.4-beta.3. Beta 2 permanece preservada como comparação/rollback e não foi promovida para oficial.
- Não houve migration, alteração de schema, exclusão de dados ou mudança de Storage. Quotas atuais não puderam ser lidas; último snapshot histórico (27/11) mostrava Log Ingestion em 53%.

## 3.5.4-beta.1 (2026-11-30, agenda automation and permissions)

### Corrigido e melhorado
- Remove os controles flutuantes de microfone/compartilhamento quando não há uma chamada local realmente ativa; aplica a regra em temas claro e escuro.
- Libera treinamentos diários e responsável pelo Aulão para edição por Ricardo, Guilherme e Lohan.
- Mantém cada membro limitado ao próprio almoço; Ricardo pode editar o almoço de qualquer membro.
- Confirma a troca de status por meio da Store nativa do Sale Smartly. A automação não força um patch local de status para simular sucesso.
- Na entrada e no fim de cada almoço, tenta pausar a fila como Ocupado/Almoçando e restaurá-la para Online.
- Se a sessão correta do Sale Smartly não estiver aberta, a conta ativa não corresponder ao membro ou a fila recusar a ação, a falha fica registrada no estado JSONB existente e aparece como um indicador vermelho "!" ao lado da versão do membro.
- Falhas são tentadas novamente a cada 60 segundos enquanto a sessão correspondente estiver disponível; foco/retorno à aba e reconexão também disparam reconciliação.

### Limites conhecidos
- A mudança nativa exige que o Sale Smartly esteja aberto, conectado e autenticado na conta do membro correspondente. O servidor não consegue alterar a fila de um navegador fechado.
- Runtime beta: função upstatus-354-beta1 deployment v1 ACTIVE, source hash 6d446a490b82ebd1531f09d64dfbe9332019ac502c8fe037e9d53ffd7f6d586b, no projeto de produção. /health e /api/update-info confirmaram 3.5.4-beta.1; o userscript servido confirmou namespace upseller-test, rota e prefixo beta. /api/agenda e /api/agenda/failures sem sessão retornaram 401, o gate de autenticação esperado. A função estável upstatus v8 permanece intacta.
- Validação GitHub Actions PR #2404 passou. Não há migration, alteração de schema ou limpeza de dados. Falhas usam team-agenda-runtime-v1, o registro JSONB já existente; a leitura pós-deploy confirmou que a agenda oficial e o runtime não foram alterados pelo deploy.
- Quotas Supabase atuais não puderam ser consultadas por ferramenta conectada; o último snapshot conhecido é histórico (27/11/2026, Log Ingestion 53%).

## 3.5.3 (2026-11-30, official stable release)

### Corrigido
- Corrige o endereço-base da API embutido no userscript estável: chamadas de agenda, status e demais rotas passam a apontar para a Edge Function oficial `upstatus`, não para a função separada de screen-share.
- Restaura a leitura da programação oficial da equipe usando o registro existente `team-agenda-v1`; nenhum dado foi recriado ou sobrescrito.
- Corrige o dimensionamento da Agenda da equipe: painel preso à viewport, largura/altura limitadas à tela, rolagem interna e cabeçalho horizontal com ícone, título e data.
- Atualiza a allowlist de atualização e adiciona regressões para a API-base correta e as regras responsivas da agenda.

### Promoção e verificação
- A candidata `3.5.3-beta.2` foi validada com dados reais e aceita explicitamente por Ricardo antes da promoção.
- Produção: função `upstatus`, deployment v8 ACTIVE, `verify_jwt=false`, hash `be7f556c2533660a78962cbe291c834dfa896c86e8e40617ea732069f0c76036`.
- `/health` retornou `ok:true`, versão `3.5.3`; `/api/update-info` retornou `3.5.3`; o instalador servido confirmou `@version 3.5.3`, namespace `upseller` e URL oficial.
- A rota `/api/agenda` sem sessão retornou 401 (gate de autenticação esperado), não 404. Os dados salvos da agenda foram conferidos em consulta somente de leitura após o deploy.
- GitHub PR #191 mesclada; validação master #2395 passou. O deploy foi feito pela integração Supabase após o caminho CLI/GitHub Actions continuar retornando 403.

### Escopo e segurança
- Nenhuma migration, alteração de schema, exclusão de dados ou mudança em Storage.
- A função de beta `upstatus-353-beta2` (v1 ACTIVE) permanece separada como referência de comparação/rollback; a função estável `upstatus` é a única rota oficial do instalador.
- O consumo Supabase não pôde ser lido em tempo real. Último snapshot disponível (27/11): Log Ingestion 0.53/1 GB (53%). Isso é histórico e deve ser rechecado antes de mudanças que aumentem consumo.

## 3.5.3-beta.1 (2026-11-30, agenda API routing fix)

### Corrigido
- Corrige o endereço base de API embutido no userscript estável: as chamadas de API passam a apontar para a Edge Function `upstatus`, em vez da função separada de screen-share, que não possui as rotas da agenda.
- Adiciona teste de regressão no validador para garantir que o userscript estável use o endpoint oficial da API.
- Beta de validação isolada em Staging, função `upstatus-353-beta1`, namespace e armazenamento próprios. Nenhuma alteração na função oficial ou nos dados de produção.
- Staging v1 ACTIVE; `/health` e `/api/update-info` confirmaram `3.5.3-beta.1`; o userscript servido confirmou namespace `upseller-test` e API base no próprio Staging. `/api/agenda` sem sessão retornou 401 esperado, confirmando a rota em vez de 404. GitHub Actions #2384 passou.

## 3.5.2 (2026-11-27, approved stable release)

### Sale Smartly status synchronization
- Promotes the user-tested Beta 2 implementation: Sale Smartly's native Pinia `user.onlineStatus` is the source of truth.
- Direct changes made inside Sale Smartly are mirrored into UpStatus and shared with the team through the existing Realtime channel.
- UpStatus manual, remote and agenda-triggered changes execute the native Sale Smartly action first. The server accepts the status write only after the client confirms success.
- Programmatic status changes are tagged to avoid observer feedback loops.

### Team agenda
- Adds the polished `Agenda da equipe` screen inside the settings menu. History remains in the same menu.
- Ricardo, Guilherme and Lohan can see the full agenda. Each member edits only their own daily lunch choice: 12h–13h or 13h–14h.
- Only Ricardo can assign the four daily training slots (10h, 11h, 15h and 16h) and the weekly Aulão owner. Unassigned training slots do not change any status.
- The Aulão owner is saved by week, using Monday as the week key. The selected owner remains visible through Saturday and Sunday; the next assignment window starts on the following Monday. The Aulão takes place Monday–Friday, 15h–17h.
- The agenda explicitly labels daily and weekly items and shows the week range and the saved Aulão owner.
- No automatic morning activation is added. Weekday end-of-day Away remains scheduled for 18h. Schedule reconciliation still requires the member's Sale Smartly session to be open.

### Update compatibility
- The official updater continues to compare semantic version components and verifies the manifest version against the served userscript before offering an update.
- Regression validation confirms that 3.5.2 is newer than 3.4.7, 3.4.8 and 3.5.0. No separate minimum-version block is introduced.

### Scope
- The general light-theme call-control appearance still has visual adjustments pending and is intentionally not claimed as fixed by this release; Ricardo will address those one by one in a later update.
- No database migration, account deletion, history cleanup, or Storage migration is included.
- Official installer: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Production promotion completed on 2026-11-30 via connected Supabase deployment tool after the GitHub Actions CLI deploy returned 403. Runtime deployment version 7 is ACTIVE, `verify_jwt=false`. `/health` returned `ok:true`, version `3.5.2`; `/api/update-info` returned `3.5.2`; served installer header verified `@version 3.5.2`, namespace `upseller`. Quota metrics were not live-readable at deploy time; no migration, deletion or storage change was performed. The GitHub workflow 403 remains unresolved.

## 3.5.1-beta.2 (2026-11-27, isolated live-data candidate)

### Sale Smartly is the source of truth
- Added a Pinia store watcher for the current user's native `onlineStatus`; direct Sale Smartly changes are mirrored back into UpStatus and broadcast through the existing team Realtime topic.
- UpStatus-originated manual, remote and scheduled changes must first execute the native Sale Smartly action and confirm the resulting status before writing the UpStatus status record/history.
- Programmatic Pinia changes are tagged so the observer does not echo the same change back as a second user action.
- Direct status changes made inside Sale Smartly receive the generic reason `Alterado no Sale Smartly` where the source does not expose a reason.

### Team agenda
- Added `Agenda da equipe` inside the settings gear and moved the History button into that same menu.
- The agenda is visible to Ricardo, Guilherme and Lohan. Each member can edit only their own lunch choice (12h–13h or 13h–14h); all members can see the team's selected schedule.
- Only Ricardo can edit the four daily training slots (10h, 11h, 15h and 16h) and the weekly Aulão owner. Empty training slots do not change anyone's status.
- Aulão owner persists for the Monday–Friday week, 15h–17h. Lunch and training entries are daily.
- No automatic morning activation is added. Weekday shift end is scheduled at 18h.
- Browser-side reconciliation checks the current desired state on schedule boundaries and on focus/resume; it does not replay missed transitions in sequence. Native status changes still require the user's Sale Smartly session to be open.

### Visual corrections
- Replaced the unsuccessful Beta 1 waiting-artwork override with a targeted normal-flow layout correction for the Sale Smartly empty-state GIF.
- Revised light-mode room and mini-player call controls individually (microphone, speaker, screen sharing and leave); dark-mode rules are not intentionally changed.

### Live-data test isolation
- Uses the new dedicated function `upstatus-351-test` in production project `mvjqunhjxkbfcrxkjtgf`, with namespace `upseller-test`, local prefix `upstatus_351_beta2_`, independent installer route, and shared live DB/Storage/Realtime.
- Existing production `upstatus` and Beta 5 `upstatus-test` remain untouched. No SQL migration, account deletion or historical-data cleanup is included.
- GitHub Actions validation run **#2372** passed, including deterministic agenda schedule tests. Production-project function `upstatus-351-test` is deployed as version **1**, ACTIVE, source hash `65f799972b086081304e1e0895b41f2ce385c61b46545bb43f231d42ff8ae2af`. `/health`, `/api/update-info`, the served userscript header (`3.5.1-beta.2`, namespace `upseller-test`) and `/api/members` were verified. Ricardo's manual acceptance is still required.

## 3.5.1-beta.1 (2026-11-27, Staging candidate)

### Team member allowlist
- Applied the Ricardo / Guilherme / Lohan allowlist at client entry points for login, text mentions, health, team presence and call participants.
- Fixed the beta backend route: its API now uses the Staging upstatus-test function instead of the old production legacy API route that returned every database user.
- Kept historical database records intact; no user rows or message history are deleted.

### Interface corrections
- Constrained the Sale Smartly empty-state artwork to its own layout area, removed it from hit testing, and limited its dimensions on smaller viewports.
- Kept the login update footer on a single line, with the transient update status ellipsized instead of wrapping.
- Reworked light-theme call controls for both the in-panel controls and minimized call bubble, with explicit semantic colors and visible SVGs. Dark-theme rules are unchanged.
- Replaced the tiny recording-cancel glyph with a larger centered SVG X and fixed-size control.

### Isolation and verification
- Beta uses the existing Staging Supabase project, function upstatus-test, an independent Realtime topic, ringtone channel and local storage prefix.
- Production upstatus, production upstatus-test, the stable userscript and master branch are not modified.
- No database migration or data deletion is part of this candidate.
- GitHub Actions validation run #2367 passed. Staging `upstatus-test` is deployed as version 8 (ACTIVE), source hash `66451104ef80f36919d19bc34e9628eb52d3b23446a354fa83a7a74924afc130`; `/health`, `/api/update-info`, served userscript header and `/api/members` were verified. Manual acceptance remains with Ricardo.

## 3.5.0 (2026-11-27)

### Status synchronization without page reload
- Updated the Sale Smartly status integration to use its native Vue/Pinia action, `user.switchOnlineStatus({ online_status, event_type: "0" })`, rather than a parallel request plus heuristic state mutation.
- Validates the active Sale Smartly account through `user.nickname` and updates only its confirmed reactive `user.onlineStatus` field.
- Remote commands invoke the same native action in the target member's own Sale Smartly session and respect `canSelectOnlineStatuses`.
- Fixed the Realtime client URL and publishable key to use the active Supabase project while retaining the existing Realtime topic and shared live-team integration.
- Confirmed status synchronization on Ricardo's and Guilherme's Sale Smartly sessions without manually refreshing the page.
- Inline UpStatus messages and chat error notices now disappear after three seconds with a short fade/slide animation. The persistent Sale Smartly connection indicator remains visible because it represents connection state, not a transient notice.
- Existing chat notification toasts retain the same three-second lifetime. No new database schema, channel, subscription, polling loop, or success logging was added.

### Release and compatibility
- Official userscript version: `3.5.0`.
- Beta 5 test function remains separate at `upstatus-test`; official `upstatus` and stable updater URLs are independent.
- Supabase production function `upstatus` remains deployed separately from the beta test function.
 
## 3.5.0-beta.5 (2026-11-27, deployed for testing)

### Corrigido o sincronismo nativo de status
- Substituída a chamada manual ao endpoint `online-switch` pela ação oficial da Store Pinia do Sale Smartly: `user.switchOnlineStatus({ online_status, event_type: "0" })`.
- A atualização visual valida a identidade da conta ativa pelo `nickname` e altera somente o campo reativo confirmado `user.onlineStatus`; a busca heurística ampla da Beta 4 foi removida.
- Comandos remotos executados no navegador do membro-alvo usam a ação nativa na sessão daquele próprio membro, preservando as regras e os eventos internos do Sale Smartly.
- Corrigidos o host e a chave publishable do Supabase Realtime para o projeto atualmente ativo `mvjqunhjxkbfcrxkjtgf`, mantendo o tópico Realtime existente.
- Mantido o comportamento sem F5 e sem novo canal, polling ou logging de sucesso.
- Implantada na função dedicada `upstatus-test` (deployment version 4, ACTIVE); `/health` confirmou `3.5.0-beta.5`. A função oficial `upstatus` permaneceu em 3.4.9.
- Validação GitHub Actions #2359 aprovada. A confirmação manual de propagação visual entre sessões permanece pendente.

## 3.5.0-beta.4 (2026-11-27)

### Atualização visual nativa do status, sem F5
- Removido o reload automático do Sales Smartly depois da alteração de status local e da execução de comandos remotos.
- Depois da resposta de sucesso da API `online-switch`, o userscript tenta atualizar o estado reativo da interface Vue/Pinia do Sales Smartly.
- O sincronizador identifica campos de status em stores e componentes de usuário/perfil e em registros da equipe que correspondam ao membro alterado.
- A atualização é limitada a campos de status reconhecidos e ao usuário correspondente; não altera status de pedidos ou outros objetos.
- Depois de cada alteração, o evento `user_status` é enviado pelo canal Realtime já existente. Cada instalação conectada tenta atualizar localmente o registro visual do membro correspondente na própria interface do Sale Smartly.
- A resposta local informa se os campos visuais foram encontrados. Se não houver estado reconhecido, o UpStatus avisa que a atualização visual não foi confirmada, sem recarregar a página.
- Não foi criado novo canal nem assinatura Realtime; o fluxo de autenticação, a API de status e o banco compartilhado permanecem iguais.

## 3.5.0-beta.3 (2026-11-27)

### Reconexão com a instância original
- O beta agora é servido por uma Edge Function independente, `upstatus-test`, no projeto Supabase original. A função oficial `upstatus` permanece intacta.
- A API beta usa o mesmo banco de dados e Storage da equipe, permitindo compartilhar status, chat, histórico, perfis e anexos com quem continua na versão estável.
- O beta volta a usar o tópico Realtime e o canal de coordenação de ringtone oficiais, permitindo chat e sala de voz entre versões.
- O namespace e o prefixo de armazenamento local do userscript beta continuam separados.
- As respostas de equipe, status, saúde, chat, perfis e digitação do beta filtram os membros atuais, sem apagar dados históricos de produção.
- Corrigido o canal de atualização beta: manifesto separado, URL correta da função beta e comparação de versão completa com `preRelease`.

## 3.5.0-beta.2 hotfix (2026-11-27)

### Corrigido erro de autenticação no backend
- Restaurada a resolução de contexto de sessão para usuários permitidos, sem qualquer fluxo ou identidade de convidado.
- O backend volta a resolver `/api/me` e as rotas autenticadas de chat/status usando somente sessões de Ricardo, Lohan e Guilherme.

## 3.5.0-beta.2 (2026-11-27)

### Corrigido carregamento inicial do userscript
- Adiado o início do userscript para `document-end`, evitando a execução antes de o DOM da página estar disponível.
- Corrigida a allowlist do atualizador para aceitar o artefato beta servido pelo projeto Supabase de TEST, sem aceitar URLs arbitrárias.
- Mantida a separação completa entre TEST e produção; nenhuma função ou artefato de produção foi publicado.

## 3.5.0-beta.1 (2026-11-27)

### Removed legacy team access
- Removed the two temporary guest identities, their login pages, session handling, API routes, presence handling, and dedicated chat styling.
- Restricted account lookup and team-member discovery to Ricardo, Lohan, and Guilherme.
- Staging database cleanup retains only those three team accounts. Production data and deployment remain unchanged.
- Deployed to Staging as `upstatus-test` v2; health, member discovery, removed-account setup behavior, and served userscript verified.

## 2026-11-27

### 3.4.9 (stable)
- Fix the in-app update checker by using Tampermonkey's `GM_xmlhttpRequest` for the GitHub manifest and the hosted userscript, avoiding page-context fetch/CORS failures.
- Open the exact script URL verified against the release manifest, including for older installations whose saved update URL is stale.

## 2026-10-22

### 3.1.0 (stable)
- Replace the Ricardo-only legacy test panel with a shared Audio Diagnostics panel accessible to all users from Settings.
- Add real microphone capture testing with device selection when supported, live input-level metering, permission/error feedback, and explicit cleanup.
- Add local output-tone testing with adjustable volume and playback-block feedback.
- Add live WebRTC/Realtime diagnostics and a copyable technical report without recording or uploading audio.
- Remove obsolete simulated-call and ringtone test controls; isolate microphone and output test AudioContexts so stopping one test does not interrupt the other.

### 3.0.62 (stable)
- Fix ICE candidate ufrag matching: parse the candidate and remote SDP with correctly escaped regular expressions so valid ICE candidates are not silently discarded.
- Reset stale failed peer connections when receiving a fresh offer and tune bounded recovery backoff.

### 3.0.61 (stable)
- Add bounded automatic peer recovery on WebRTC connection/ICE disconnection or failure, using backoff and the existing deterministic offer initiator.
- Clear retry timers and attempt counters when leaving the voice room to avoid stale retries or reconnect loops.

### 3.0.60 (stable)
- Restore the ICE candidate-to-remote-description matcher required by WebRTC signaling; the missing helper caused `voiceRoomCandidateMatchesRemote is not defined` and stopped audio negotiation.

### 3.0.59 (stable)
- Add per-tab voice session IDs and ignore stale presence/leave events so older broadcasts cannot remove a participant from a newer session.
- Keep each remote audio stream stable across track events, create one analyser per peer, and clean up peer audio resources on disconnect.
- Disable automatic gain control and browser noise suppression for voice capture to reduce audio pumping and voice gating; keep echo cancellation enabled.
- Extend the participant heartbeat expiry window to 30 seconds to tolerate transient missed broadcasts.

### 3.0.58 (stable)
- Style the empty-room message as subdued, left-aligned supporting copy instead of a centered bold heading.
- Restore bullet separators between connection state, call duration, and ping.
- Queue ICE candidates until a remote description is ready and discard candidates whose ICE ufrag belongs to a stale negotiation, reducing intermittent WebRTC negotiation failures.

### 3.0.57 (stable)
- Use ASCII-safe voice-room labels and separators to prevent replacement glyphs in the empty state and call status.
- Disable accidental text selection across UpStatus controls while preserving selection in inputs, textareas, editable fields and chat message text.
- Align the minimized call control panel with the floating UpStatus bubble and add a small connector tail toward the avatar.
- Preserve the 3.0.56 compact empty-state layout and stable participant DOM reuse.

### 3.0.56 (stable)
- Compact the empty Chat de Voz card into a three-row layout with the join button aligned beside the empty-state text.
- Reconcile participant chips by identity and update only changed state, preventing the shared timer from rebuilding avatars and names every second.
- Use the handset hang-up icon consistently in maximized and minimized call controls, with red treatment in light and dark themes.
- Fine-tune the minimized call-control bubble alignment and retain existing voice analysis, wave, WebRTC and Realtime behavior.
- Preserve existing production namespace, storage keys, Realtime topic, chat, documents, status management and other features.

### 3.0.55 (stable)
- Replace the floating call-status badge with a compact call-control bubble to the left of the UpStatus avatar while minimized.
- Add microphone and hang-up controls to the floating call bubble, plus the current speaker avatar with an organic audio wave behind it.
- Drive the speaker wave from existing local and remote audio analysis; keep it subtle when nobody speaks and muted when the microphone is silenced.
- Animate call-card transitions between joining, connected, and idle states, and animate the floating controls as the panel is minimized or restored.
- Size participant chips to their names while retaining a single row for up to three participants.
- Preserve existing production namespace, storage keys, realtime topic, call negotiation, chat and other features.

## 2026-10-21

### 3.0.54 (stable)
- Redesign the empty Chat de Voz state with an inviting message and prominent join action.
- Add short synthesized join/leave sound cues for active voice-chat participants through the existing realtime room channel.
- Show connecting/connected status and WebRTC round-trip latency when available; remove the normal in-room status sentence.
- Keep up to three participant chips on one row with responsive name truncation.
- Add a voice activity badge to the minimized UpStatus bubble, including a distinct muted-microphone state.
- Preserve the production namespace, storage keys, realtime topic, chat, documents, status management, and call features.

## 2026-10-21

### 3.0.53 (stable)
- Rename the shared team voice room to “Chat de Voz” for a clearer, more natural label.
- Preserve the 3.0.52 synchronized voice-room timer, compact layout, member version labels, and centered hang-up icon.
- Voice join/leave sound cues are being prepared separately for testing before stable inclusion.

## 2026-10-21

### 3.0.52 (stable)
- Promote the validated Beta 6 team voice-room interface and synchronized session timer to the official release.
- Tighten spacing between Sale Smartly sync status and the voice room; hide empty message space.
- Place member version labels beside names and center the red hang-up handset icon.
- Preserve the 3.0.51 call-discovery/request-to-join flow, chat reliability, and document styling improvements.
- Production deployment targets `upstatus`; the isolated `upstatus-test-3-0-52-beta6` endpoint remains available for testing.
- Real-time voice audio and timer synchronization should still be verified with multiple live participants.

## 2026-10-21

### 3.0.51 (stable)
- Added an animated green phone indicator on team avatars when an active group call is detected.
- Added targeted requests to join an existing group call, with accept/decline handling before attempting to connect.
- Improved cross-version active-call discovery using the shared Realtime presence topic.
- Strengthened light-mode document card gradients in chat messages and the shared-document library, with distinct blue, red and green file-type treatments.
- Preserved the vivid dark-mode document styling and improved light-mode contrast for icons and download controls.
- Production stable release. Call admission and audio still require validation with multiple live users; this release does not claim screen-share forwarding support.

## 2026-10-21

### 3.0.51-beta3
- Fix active-call discovery across stable 3.0.50 and beta test builds by listening on the shared call-presence topic.
- Keep beta3 storage and ringtone identifiers isolated from stable and beta builds.
- Includes beta2 light-theme document styles, animated call indicator, and request-to-join flow.
- Test-only build; production 3.0.50 and Beta 10/11 endpoints remain unchanged.

## 2026-10-21

### 3.0.51-beta2
- Improve light-theme styling for shared documents and document attachments.
- Add animated green phone indicator on team avatars for detected active calls.
- Add targeted request-to-join flow with accept/decline and approval before starting group mesh connection.
- Test-only build; production 3.0.50 and Beta 10/11 endpoints remain unchanged.

## 2026-10-21

### 3.0.50 (stable)
- Promote the current 3.0.50 candidate to the official stable channel.
- Includes document attachment and shared-document UI fixes, the restored WebRTC group-call engine, and active-call discovery/join signaling.
- Limitation: screen-share transmission and remote screen display are not included in this release.
- Production deployment targets `upstatus`; beta10 test endpoint remains unchanged.

## 2026-10-21

### 3.0.50-beta11
- Created isolated beta11 endpoint so beta10 remains untouched.
- Added active-call discovery and the "Entrar na chamada" team-card action.
- Joining an active call requests microphone permission and notifies current participants to establish WebRTC mesh connections.
- Screen sharing is not included in this beta yet.
- Test environment only; production function unchanged.

## 2026-10-21

### 3.0.50-beta10
- Added realtime discovery of active group calls and a visible "Entrar na chamada" action in team member cards.
- Joining an active call requests microphone access and notifies current participants to establish the WebRTC mesh.
- Screen-share streaming is not yet included in this change; it requires the separate display-capture and remote-video integration.
- Test environment only; production function unchanged.

## 2026-10-21

### 3.0.50-beta10
- Fix userscript startup syntax error in chat document rendering.
- Distinguish document icons by file type and fix shared-document list height and scrolling.
- Restore the WebRTC mesh group-call engine, participant invitations, and group-call controls in the test build.
- Test environment only; production function unchanged.

### 3.0.50-beta10
- Fix userscript startup syntax error in chat document rendering.
- Distinguish document icons by file type and improve spreadsheet/CSV labels.
- Fix the shared-document list height so it fills the available library panel and scrolls instead of being capped.
- Test environment only; production function unchanged.

### 3.0.50-beta10
- Fix a duplicated `else` in chat message rendering that caused a JavaScript syntax error and prevented the entire userscript from starting.
- Validate the generated production and test userscripts by parsing the complete artifacts before release.
- Test environment only; production function unchanged.

### 3.0.50-beta1
- Add chat document attachments for PDF, DOC/DOCX, XLS/XLSX, CSV, PPT/PPTX, TXT, and RTF.
- Limit document uploads to 10 MB and retain existing image/video limits.
- Render document cards with the original filename and a download action.
- Based on validated 3.0.49-beta4; test environment only.


## 2026-10-20

### 3.0.48
- Promoted the validated beta17 client behavior to the stable 3.0.48 release.
- Added a media library with sender, upload date, file size, responsive layout, and light/dark theme support.
- Reused the chat image lightbox for library images and added a matching centered video viewer; closing media leaves the library open, with Escape or backdrop click dismissing only the media.
- Improved the library close control and standardized the chat header icon with the floating chat shortcut.
- Preserved the unread-bubble recovery mechanism and fixed userscript syntax issues that could prevent the full script from starting.
- Consolidated chat reliability improvements introduced since 3.0.42, including history synchronization, scroll behavior, notifications, emoji/context menus, media viewing, and empty-chat illustration customization.
- No database schema changes; production backend logic and guest portal/session routes are preserved.

## 2026-10-19

### 3.0.45
- Promoted the tested chat reliability and interface updates from the beta build to the official userscript.
- Keep the chat pinned to the latest message after sending and reopening; preserve history position while the user is reading older messages.
- Added a latest-message arrow indicator hook for incoming messages while scrolled up. Known limitation: the blinking dot has not been visually confirmed and may not appear in the current release.
- Fixed the system-health state query so `Alertas e comandos` reports the correct status.
- Fixed emoji picker dismissal when clicking outside or closing the chat, and moved the image lightbox to the page-level overlay.
- No database schema changes or session-lifecycle actions.

## 2026-10-19

### 3.0.44
- Fixed the fast chat endpoint's undefined cutoff, which caused HTTP 500 responses while syncing messages.
- Render cached incoming messages immediately when reopening the chat and force a fresh history load.
- Made retry resilient to an in-flight request and kept a retry action available even when cached messages exist.
- Removed numeric unread counters while retaining a simple red chat indicator.
- Show desktop chat notifications only when the UpStatus tab is hidden or the browser window is not focused.
- No database or session-lifecycle changes.

# Changelog

## 2026-12-01

### 3.5.6-beta.1 (candidate)
- Harden team presence consistency with a shared 90-second threshold in both status payloads; preserve stable `client_version` when a beta client confirms a status change; keep the complete 180-second remote acknowledgement window during network errors.
- Keep aggregate `/api/status` traffic capped at the previous up-to-12 requests/minute/client ceiling by splitting the former 5-second refresh into six 10-second UI refreshes plus six 10-second Worker heartbeats.
- Add an authenticated background Worker heartbeat for UpStatus presence using the existing 10-second request cadence while reducing foreground refresh from five to ten seconds.
- Add a compact heartbeat route that updates only the authenticated user's existing presence timestamp.
- Extend connected-state tolerance to 90 seconds for ordinary background timer throttling.
- Recover Realtime, queued remote commands, identity watcher and agenda reconciliation when the hidden page resumes.
- Normalize Sale Smartly identity matching and wait briefly for Pinia hydration while retaining wrong-account protection.
- Extend remote queue-command acknowledgement window to three minutes.
- Candidate only. Production stable 3.5.5 remains unchanged; background freeze/device sleep can still suspend Workers and Sale Smartly's own connection.


## 2026-10-17

### 3.0.43
- Allow users to replace the Sale Smartly empty-chat illustration with a local JPEG or animated GIF (up to 5 MB).
- Preserve native GIF animation and transparency; hide the original illustration while a custom image is active.
- Ask for confirmation before removing the custom image and restore the original illustration when removal is confirmed.
- Keep the feature local to the user's browser; no database changes.

## 2026-10-17

### 3.0.42
- Bumped the official release version so userscript managers detect and offer the update.
- Kept the blue Sale Smartly back arrow, native-sized button, 8px spacing, Escape shortcut, and safe conversation deselection.
- Preserved all existing UpStatus functionality and the active Sale Smartly session.

## 2026-10-17

### 3.0.41
- Added a blue back-arrow button beside Sale Smartly's native end-session control to deselect the active conversation and return to the empty-chat screen.
- Matched the arrow button's dimensions to the native control and added spacing between the buttons.
- Added Escape as a keyboard shortcut for the same deselection action, while avoiding text fields and open dialogs.
- Hide the arrow after a successful deselection and restore it when another conversation is selected.
- Preserve the active support session: this action does not close, remove, or end the Sale Smartly session.

## 2026-10-17

### 3.0.40
- Refined the chat experience with stable emoji/context menus, scrolling, message layout, and preserved sharing behavior for Lucca and Ycaro guest sessions.
- Reworked audio messages with a unified player, decoded-audio waveform with an irregular fallback, opacity-only playback progress, normal-weight bars, and no mute button.
- Added closing animations to patch notes, update prompts, profile modal, remote control overlay, and chat image lightbox, respecting reduced-motion preferences.
- Preserved the Ycaro guest chat page and its dedicated password/session/API flow in the production Edge Function.

# Changelog

## 2026-10-16

## 3.0.39
- Polido o modo claro do chat: botões do cabeçalho e área de digitação agora seguem a paleta clara.
- Corrigidas as cores do balão de notificação para respeitar o tema ativo.
- O indicador do chat fica verde quando não há mensagens novas e vermelho pulsante quando há mensagens não lidas.
- Ajustado o microfone no modo claro: branco no estado normal, azul ao passar o mouse e vermelho durante a gravação.
- Mantido o comportamento de abrir o chat pelo indicador e limpar o aviso ao abrir.

## 2026-10-15

## 3.0.36
- Corrigida a rolagem do chat com uma verificação baseada na posição real da última mensagem dentro da área rolável.
- Adicionado acompanhamento de alterações no conteúdo para repetir a rolagem após atualizações e carregamento de elementos.
- Preservada a correção do contador de mensagens não lidas introduzida na versão 3.0.35.

## 2026-10-15

## 3.0.35
- Corrigida a atualização do contador de mensagens não lidas durante as consultas rápidas do chat, sem depender de uma recarga completa.
- Reforçada a rolagem inicial para a mensagem mais recente com novas tentativas após o layout inicial, especialmente em navegadores Chromium.
- Mantidos o fluxo de leitura no servidor e o botão flutuante para abrir e fechar o chat.

# Changelog

## 2026-10-15

## 3.0.34
- Corrigido o registro de leitura do chat mesmo quando o cache local está vazio e após atualizações do histórico sem mudança no conteúdo.
- Corrigida a validação do cache de renderização para verificar a lista DOM atual, evitando que a conversa fique presa no histórico antigo.
- Reforçada a rolagem inicial para a mensagem mais recente, inclusive enquanto imagens e outros elementos terminam de carregar.
- Mantido o comportamento do botão flutuante de chat para abrir e fechar a conversa.

## 2026-10-15

## 3.0.33
- Corrigido o recebimento de mensagens do chat sem precisar recarregar a página, mantendo a consulta periódica como fallback quando o Realtime não cobre o ambiente de origem.
- Corrigido o reaparecimento de notificações já lidas após F5, persistindo os identificadores das mensagens notificadas e estabelecendo corretamente a referência inicial do histórico.
- Melhorada a rolagem do chat para ir diretamente à mensagem mais recente ao abrir a conversa.
- O botão flutuante do chat agora alterna entre abrir e fechar a conversa.



## 2026-10-08

## 3.0.27
- Chamadas em grupo com múltiplas conexões WebRTC e convite de participantes.
- Mini dock de chamada mais compacta, com avatar do participante ativo e destaque dinâmico conforme a voz detectada.
- Melhorias de estabilidade na sinalização WebRTC pelo Supabase Realtime.
- Chat com envio de áudio exibido imediatamente para o próprio remetente.
- Formas de onda dos áudios do chat calculadas a partir do volume real e reutilizadas entre renderizações.
- Correções de encoding UTF-8 para acentos e emojis.
- Produção permanece isolada do ambiente TEST durante o desenvolvimento.


## 3.0.27-beta.7
- Otimizado o carregamento das formas de onda do chat.
- A forma de onda de cada áudio é calculada uma vez e reutilizada nas renderizações seguintes, evitando que os áudios antigos aparentem recarregar ao enviar uma nova mensagem.
- Não altera a lógica de chamadas WebRTC, chamadas em grupo ou sinalização de chamadas.

## 3.0.27-beta.6
- Corrigido o áudio enviado pelo próprio usuário para aparecer imediatamente no chat, sem depender do eco do Realtime.
- Barra de áudio agora gera uma forma de onda baseada no volume real do arquivo, substituindo a barra fixa.
- Durante a reprodução, o progresso continua sendo destacado sobre a forma de onda.
- Não altera a lógica de chamadas WebRTC, chamadas em grupo ou sinalização de chamadas.

## 3.0.27-beta.5
- Corrigido o envio de áudio no chat para o próprio remetente.
- Após o servidor criar a mensagem de áudio, o remetente recebe a mesma mensagem pelo canal rápido do chat e a exibe imediatamente.
- Não altera a lógica de chamadas WebRTC, chamadas em grupo ou sinalização de chamadas.

### Release pipeline v1
- Established `3.0.26` as the production baseline.
- Added `develop` as the TEST/integration branch.
- Added a single release configuration file.
- Extracted the userscript into a readable source template.
- Extracted the Edge Function into a generated source template.
- Added reproducible build and validation scripts.
- Isolated TEST storage, Realtime signaling, and ringtone coordination.
- Added validation, manual TEST deployment, and manual production workflows.
- Automatic TEST deployment is intentionally paused until GitHub Actions Supabase secrets are configured.
- Production runtime was not modified by the pipeline refactor.

### 3.0.27-beta.1
- Iniciada a nova linha de desenvolvimento para chamadas em grupo.
- Preparado o primeiro ciclo beta para evoluir o motor de chamadas WebRTC sem alterar a produção.

### 3.0.27-beta.2
- Corrigido o encoding UTF-8 do userscript para restaurar acentos e emojis corretamente.

### 3.0.27-beta.4
- Reformulada a mini dock da chamada em grupo para ficar mais compacta e discreta.
- Adicionado avatar único do participante ativo, alternando automaticamente conforme a voz detectada.
- Adicionado destaque dinâmico do falante com escala e brilho proporcionais ao nível de áudio.
- Mantidos os controles de microfone, adição de participante, saída e contador da chamada.

### 3.0.27-beta.3
- Reforçado o envio de sinalização WebRTC pelo Supabase Realtime.
- Ativada confirmação de broadcast e diagnóstico explícito de falhas do canal.
## 2026-10-21

### 3.0.53 (stable)
- Rename the shared team voice room to “Chat de Voz” for a clearer, more natural label.
- Preserve the 3.0.52 synchronized voice-room timer, compact layout, member version labels, and centered hang-up icon.
- Voice join/leave sound cues are being prepared separately for testing before stable inclusion.

## 2026-10-21

### 3.0.52 (stable)
- Promote the validated Beta 6 team voice-room interface and synchronized session timer to the official release.
- Tighten spacing between Sale Smartly sync status and the voice room; hide empty message space.
- Place member version labels beside names and center the red hang-up handset icon.
- Preserve the 3.0.51 call-discovery/request-to-join flow, chat reliability, and document styling improvements.
- Production deployment targets `upstatus`; the isolated `upstatus-test-3-0-52-beta6` endpoint remains available for testing.
- Real-time voice audio and timer synchronization should still be verified with multiple live participants.

## 2026-10-21

### 3.0.51 (stable)
- Added an animated green phone indicator on team avatars when an active group call is detected.
- Added targeted requests to join an existing group call, with accept/decline handling before attempting to connect.
- Improved cross-version active-call discovery using the shared Realtime presence topic.
- Strengthened light-mode document card gradients in chat messages and the shared-document library, with distinct blue, red and green file-type treatments.
- Preserved the vivid dark-mode document styling and improved light-mode contrast for icons and download controls.
- Production stable release. Call admission and audio still require validation with multiple live users; this release does not claim screen-share forwarding support.

## 2026-10-21

### 3.0.51-beta3
- Fix active-call discovery across stable 3.0.50 and beta test builds by listening on the shared call-presence topic.
- Keep beta3 storage and ringtone identifiers isolated from stable and beta builds.
- Includes beta2 light-theme document styles, animated call indicator, and request-to-join flow.
- Test-only build; production 3.0.50 and Beta 10/11 endpoints remain unchanged.

## 2026-10-21

### 3.0.51-beta2
- Improve light-theme styling for shared documents and document attachments.
- Add animated green phone indicator on team avatars for detected active calls.
- Add targeted request-to-join flow with accept/decline and approval before starting group mesh connection.
- Test-only build; production 3.0.50 and Beta 10/11 endpoints remain unchanged.

## 2026-10-21

### 3.0.50 (stable)
- Promote the current 3.0.50 candidate to the official stable channel.
- Includes document attachment and shared-document UI fixes, the restored WebRTC group-call engine, and active-call discovery/join signaling.
- Limitation: screen-share transmission and remote screen display are not included in this release.
- Production deployment targets `upstatus`; beta10 test endpoint remains unchanged.

## 2026-10-21

### 3.0.50-beta11
- Created isolated beta11 endpoint so beta10 remains untouched.
- Added active-call discovery and the "Entrar na chamada" team-card action.
- Joining an active call requests microphone permission and notifies current participants to establish WebRTC mesh connections.
- Screen sharing is not included in this beta yet.
- Test environment only; production function unchanged.

## 2026-10-21

### 3.0.50-beta10
- Added realtime discovery of active group calls and a visible "Entrar na chamada" action in team member cards.
- Joining an active call requests microphone access and notifies current participants to establish the WebRTC mesh.
- Screen-share streaming is not yet included in this change; it requires the separate display-capture and remote-video integration.
- Test environment only; production function unchanged.

## 2026-10-21

### 3.0.50-beta10
- Fix userscript startup syntax error in chat document rendering.
- Distinguish document icons by file type and fix shared-document list height and scrolling.
- Restore the WebRTC mesh group-call engine, participant invitations, and group-call controls in the test build.
- Test environment only; production function unchanged.

### 3.0.50-beta10
- Fix userscript startup syntax error in chat document rendering.
- Distinguish document icons by file type and improve spreadsheet/CSV labels.
- Fix the shared-document list height so it fills the available library panel and scrolls instead of being capped.
- Test environment only; production function unchanged.

### 3.0.50-beta10
- Fix a duplicated `else` in chat message rendering that caused a JavaScript syntax error and prevented the entire userscript from starting.
- Validate the generated production and test userscripts by parsing the complete artifacts before release.
- Test environment only; production function unchanged.

### 3.0.50-beta1
- Add chat document attachments for PDF, DOC/DOCX, XLS/XLSX, CSV, PPT/PPTX, TXT, and RTF.
- Limit document uploads to 10 MB and retain existing image/video limits.
- Render document cards with the original filename and a download action.
- Based on validated 3.0.49-beta4; test environment only.


## 2026-10-20

### 3.0.48
- Promoted the validated beta17 client behavior to the stable 3.0.48 release.
- Added a media library with sender, upload date, file size, responsive layout, and light/dark theme support.
- Reused the chat image lightbox for library images and added a matching centered video viewer; closing media leaves the library open, with Escape or backdrop click dismissing only the media.
- Improved the library close control and standardized the chat header icon with the floating chat shortcut.
- Preserved the unread-bubble recovery mechanism and fixed userscript syntax issues that could prevent the full script from starting.
- Consolidated chat reliability improvements introduced since 3.0.42, including history synchronization, scroll behavior, notifications, emoji/context menus, media viewing, and empty-chat illustration customization.
- No database schema changes; production backend logic and guest portal/session routes are preserved.

## 2026-10-19

### 3.0.45
- Promoted the tested chat reliability and interface updates from the beta build to the official userscript.
- Keep the chat pinned to the latest message after sending and reopening; preserve history position while the user is reading older messages.
- Added a latest-message arrow indicator hook for incoming messages while scrolled up. Known limitation: the blinking dot has not been visually confirmed and may not appear in the current release.
- Fixed the system-health state query so `Alertas e comandos` reports the correct status.
- Fixed emoji picker dismissal when clicking outside or closing the chat, and moved the image lightbox to the page-level overlay.
- No database schema changes or session-lifecycle actions.

## 2026-10-19

### 3.0.44
- Fixed the fast chat endpoint's undefined cutoff, which caused HTTP 500 responses while syncing messages.
- Render cached incoming messages immediately when reopening the chat and force a fresh history load.
- Made retry resilient to an in-flight request and kept a retry action available even when cached messages exist.
- Removed numeric unread counters while retaining a simple red chat indicator.
- Show desktop chat notifications only when the UpStatus tab is hidden or the browser window is not focused.
- No database or session-lifecycle changes.

# Changelog

## 2026-10-17

### 3.0.43
- Allow users to replace the Sale Smartly empty-chat illustration with a local JPEG or animated GIF (up to 5 MB).
- Preserve native GIF animation and transparency; hide the original illustration while a custom image is active.
- Ask for confirmation before removing the custom image and restore the original illustration when removal is confirmed.
- Keep the feature local to the user's browser; no database changes.

## 2026-10-17

### 3.0.42
- Bumped the official release version so userscript managers detect and offer the update.
- Kept the blue Sale Smartly back arrow, native-sized button, 8px spacing, Escape shortcut, and safe conversation deselection.
- Preserved all existing UpStatus functionality and the active Sale Smartly session.

## 2026-10-17

### 3.0.41
- Added a blue back-arrow button beside Sale Smartly's native end-session control to deselect the active conversation and return to the empty-chat screen.
- Matched the arrow button's dimensions to the native control and added spacing between the buttons.
- Added Escape as a keyboard shortcut for the same deselection action, while avoiding text fields and open dialogs.
- Hide the arrow after a successful deselection and restore it when another conversation is selected.
- Preserve the active support session: this action does not close, remove, or end the Sale Smartly session.

## 2026-10-17

### 3.0.40
- Refined the chat experience with stable emoji/context menus, scrolling, message layout, and preserved sharing behavior for Lucca and Ycaro guest sessions.
- Reworked audio messages with a unified player, decoded-audio waveform with an irregular fallback, opacity-only playback progress, normal-weight bars, and no mute button.
- Added closing animations to patch notes, update prompts, profile modal, remote control overlay, and chat image lightbox, respecting reduced-motion preferences.
- Preserved the Ycaro guest chat page and its dedicated password/session/API flow in the production Edge Function.

# Changelog

## 2026-10-16

## 3.0.39
- Polido o modo claro do chat: botões do cabeçalho e área de digitação agora seguem a paleta clara.
- Corrigidas as cores do balão de notificação para respeitar o tema ativo.
- O indicador do chat fica verde quando não há mensagens novas e vermelho pulsante quando há mensagens não lidas.
- Ajustado o microfone no modo claro: branco no estado normal, azul ao passar o mouse e vermelho durante a gravação.
- Mantido o comportamento de abrir o chat pelo indicador e limpar o aviso ao abrir.

## 2026-10-15

## 3.0.36
- Corrigida a rolagem do chat com uma verificação baseada na posição real da última mensagem dentro da área rolável.
- Adicionado acompanhamento de alterações no conteúdo para repetir a rolagem após atualizações e carregamento de elementos.
- Preservada a correção do contador de mensagens não lidas introduzida na versão 3.0.35.

## 2026-10-15

## 3.0.35
- Corrigida a atualização do contador de mensagens não lidas durante as consultas rápidas do chat, sem depender de uma recarga completa.
- Reforçada a rolagem inicial para a mensagem mais recente com novas tentativas após o layout inicial, especialmente em navegadores Chromium.
- Mantidos o fluxo de leitura no servidor e o botão flutuante para abrir e fechar o chat.

# Changelog

## 2026-10-15

## 3.0.34
- Corrigido o registro de leitura do chat mesmo quando o cache local está vazio e após atualizações do histórico sem mudança no conteúdo.
- Corrigida a validação do cache de renderização para verificar a lista DOM atual, evitando que a conversa fique presa no histórico antigo.
- Reforçada a rolagem inicial para a mensagem mais recente, inclusive enquanto imagens e outros elementos terminam de carregar.
- Mantido o comportamento do botão flutuante de chat para abrir e fechar a conversa.

## 2026-10-15

## 3.0.33
- Corrigido o recebimento de mensagens do chat sem precisar recarregar a página, mantendo a consulta periódica como fallback quando o Realtime não cobre o ambiente de origem.
- Corrigido o reaparecimento de notificações já lidas após F5, persistindo os identificadores das mensagens notificadas e estabelecendo corretamente a referência inicial do histórico.
- Melhorada a rolagem do chat para ir diretamente à mensagem mais recente ao abrir a conversa.
- O botão flutuante do chat agora alterna entre abrir e fechar a conversa.



## 2026-10-08

## 3.0.27
- Chamadas em grupo com múltiplas conexões WebRTC e convite de participantes.
- Mini dock de chamada mais compacta, com avatar do participante ativo e destaque dinâmico conforme a voz detectada.
- Melhorias de estabilidade na sinalização WebRTC pelo Supabase Realtime.
- Chat com envio de áudio exibido imediatamente para o próprio remetente.
- Formas de onda dos áudios do chat calculadas a partir do volume real e reutilizadas entre renderizações.
- Correções de encoding UTF-8 para acentos e emojis.
- Produção permanece isolada do ambiente TEST durante o desenvolvimento.


## 3.0.27-beta.7
- Otimizado o carregamento das formas de onda do chat.
- A forma de onda de cada áudio é calculada uma vez e reutilizada nas renderizações seguintes, evitando que os áudios antigos aparentem recarregar ao enviar uma nova mensagem.
- Não altera a lógica de chamadas WebRTC, chamadas em grupo ou sinalização de chamadas.

## 3.0.27-beta.6
- Corrigido o áudio enviado pelo próprio usuário para aparecer imediatamente no chat, sem depender do eco do Realtime.
- Barra de áudio agora gera uma forma de onda baseada no volume real do arquivo, substituindo a barra fixa.
- Durante a reprodução, o progresso continua sendo destacado sobre a forma de onda.
- Não altera a lógica de chamadas WebRTC, chamadas em grupo ou sinalização de chamadas.

## 3.0.27-beta.5
- Corrigido o envio de áudio no chat para o próprio remetente.
- Após o servidor criar a mensagem de áudio, o remetente recebe a mesma mensagem pelo canal rápido do chat e a exibe imediatamente.
- Não altera a lógica de chamadas WebRTC, chamadas em grupo ou sinalização de chamadas.

### Release pipeline v1
- Established `3.0.26` as the production baseline.
- Added `develop` as the TEST/integration branch.
- Added a single release configuration file.
- Extracted the userscript into a readable source template.
- Extracted the Edge Function into a generated source template.
- Added reproducible build and validation scripts.
- Isolated TEST storage, Realtime signaling, and ringtone coordination.
- Added validation, manual TEST deployment, and manual production workflows.
- Automatic TEST deployment is intentionally paused until GitHub Actions Supabase secrets are configured.
- Production runtime was not modified by the pipeline refactor.

### 3.0.27-beta.1
- Iniciada a nova linha de desenvolvimento para chamadas em grupo.
- Preparado o primeiro ciclo beta para evoluir o motor de chamadas WebRTC sem alterar a produção.

### 3.0.27-beta.2
- Corrigido o encoding UTF-8 do userscript para restaurar acentos e emojis corretamente.

### 3.0.27-beta.4
- Reformulada a mini dock da chamada em grupo para ficar mais compacta e discreta.
- Adicionado avatar único do participante ativo, alternando automaticamente conforme a voz detectada.
- Adicionado destaque dinâmico do falante com escala e brilho proporcionais ao nível de áudio.
- Mantidos os controles de microfone, adição de participante, saída e contador da chamada.

### 3.0.27-beta.3
- Reforçado o envio de sinalização WebRTC pelo Supabase Realtime.
- Ativada confirmação de broadcast e diagnóstico explícito de falhas do canal.
