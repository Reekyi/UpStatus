
## Última promoção oficial — 3.5.5 (2026-12-01)
- 3.5.5 está oficialmente promovida. PR #201 foi mesclada em master como bab6d536758975935346f34357fa4080887a7bd4; a validação pós-merge #2502 passou.
- Production upstatus v10 ACTIVE, verify_jwt=false, hash 1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f.
- /health e /api/update-info confirmam 3.5.5 e o instalador oficial está no slug /functions/v1/upstatus/upstatus.user.js.
- Beta2 upstatus-355-beta2 permanece como função separada de referência; Staging continua intacto.
- Nenhuma migration, alteração de tabela/policy, exclusão de dados ou alteração de Storage ocorreu na promoção.
- Métricas mensais Free ainda indisponíveis; Log Ingestion 53% em 27/11 é apenas dado histórico.
- Próximo ciclo novo: 3.5.6-beta.1. Não reutilizar os números 3.5.5-beta.1 ou beta.2.
## Beta implantada para aceitação manual — 3.5.6-beta.1 (01/12/2026)

- Runtime code deployed from source commit: `9aa3129108ad96d927b7038778a060c6f92c28bc`; its PR validation run `46735940260` and push validation run `46735925029` both passed. Deployment documentation follow-up commit `6be998d27a5447b2e52b4d3c1ea478446d05d1d2` also passed PR run `46736722880` and push run `46736707480`. Always re-read current refs before continuing; documentation-only commits do not change the deployed beta source.
- Runtime is already deployed: Production function `upstatus-356-beta1` v1 ACTIVE, source hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. `/health` and `/api/update-info` confirm 3.5.6-beta.1; `/api/members` lists only Ricardo, Lohan and Guilherme; unauthenticated `/api/me` is correctly false. Served installer metadata confirms version, `upseller-test` namespace and isolated updater URL. Deployed source and embedded userscript were compared with rendered candidate templates and matched exactly.
- Official `upstatus` v10 remains unchanged (hash `1e04a009f0a90a96df902cefa6fd7c63ac3fc4d77e16a4edd7363d4fcb9ae85f`); `/health` and `/api/update-info` still return 3.5.5. `upstatus-355-beta2` remains unchanged (hash `b5920c5fe99aef4bc52c39de75fbd5942603e19de7877626504b45c2af81839a`).
- The manual Sale Smartly browser acceptance test is still pending; keep PR #202 Draft and do not merge/promote until Ricardo explicitly approves.
- Correct request accounting: `/api/status` up to 12/min/client overall (six 10-second UI refreshes + six 10-second Worker heartbeats), same ceiling as previous 5-second full refresh. Existing `/api/remote-status` poll is separate and remains 5 seconds.

- Branch `beta/3.5.6-beta.1-background-session-guard` criada a partir do master 3.5.5.
- Runtime implantado e verificado: função isolada `upstatus-356-beta1` v1 ACTIVE no Production `mvjqunhjxkbfcrxkjtgf`, hash `820fc148ffbf123ba9bbd254f4e54ab67e0dfcb7cf59dfe949b7d9cb7f55f2ac`. Compartilha DB/Realtime existentes apenas para teste. Não modificar `upstatus` estável v10, `upstatus-355-beta2` ou Staging.
- Objetivo: melhorar heartbeat autenticado do UpStatus em abas secundárias, recuperação de Realtime e execução adiada de comandos remotos, além de aprimorar a identificação sem remover a trava de segurança.
- Limitação: Worker também pode congelar com aba/navegador/computador; não garante o websocket nativo do Sale Smartly e não falsifica presença.
- Métricas Free atuais indisponíveis; snapshot 27/11/2026 Log Ingestion 53% é histórico, não leitura atual.
- Health/update-info e metadados do instalador beta foram verificados. O código implantado e o userscript embutido correspondem exatamente ao resultado renderizado dos templates da branch. Teste manual de navegação/filas entre Ricardo, Lohan e Guilherme continua pendente.

## Estado atual em 01/12/2026 — promoção 3.5.5 aprovada

- Ricardo testou manualmente a Beta 3.5.5-beta.2 e aprovou explicitamente sua promoção para estável.
- Fonte candidata: branch beta/3.5.5-beta.2-instant-library-toolbar-and-staging-sync, PR #200, head 8c563ee92e57f90ad643f5097d4cbf41fdffd9ad; GitHub Actions run 46666172589 passou no head final.
- Branch de preparação da promoção: release/3.5.5-stable-promotion. Manifesto estável: release.json versão 3.5.5, preRelease vazio, URL oficial no slug upstatus do projeto Production.
- Promoção atinge apenas Production mvjqunhjxkbfcrxkjtgf e a função oficial upstatus. Manter a função comparativa upstatus-355-beta2 e Beta1 em Staging separadas e preservadas.
- Staging akbgmmpnnpwcwgcfrltw permanece ACTIVE_HEALTHY e não participa do deploy estável.
- Não houve migrations/schema changes, exclusão de dados, mudanças em policy/bucket, novas subscriptions, polling adicional ou logs de sucesso/request.
- Production DB size medido por SELECT: 22,279,859 bytes. RLS ativo em upstatus_profiles, upstatus_saved_items, users. Nenhum finding warning retornado pelo Supabase advisor/issues.
- Métricas mensais atuais de uso Free não estão disponíveis via conector. Último snapshot fornecido pelo usuário (27/11) mostrava Log Ingestion 53%; é dado histórico, não atual.
- Registre implantação, hashes, health e installer somente após confirmação real do runtime. A versão oficial final só é considerada publicada quando a função upstatus e o instalador servido confirmarem 3.5.5.

# UpStatus — Prompt de continuidade para novos chats

**Antes de responder à demanda ou alterar qualquer coisa, faça o onboarding técnico abaixo. Não pule esta etapa.**

1. Leia `AGENTS.md` na raiz do repositório `Reekyi/UpStatus`.
2. Leia integralmente `docs/UPSTATUS_RELEASE_PROTOCOL.md`.
3. Consulte no GitHub o estado atual de `master`, commits recentes, branches, tags/releases, `release.json`, `CHANGELOG.md`, README, scripts, workflows e o código relacionado à demanda.
4. Consulte no Supabase a saúde, Edge Functions e estrutura relevante dos dois projetos:
   - Produção: `upstatus-normal`, ref `mvjqunhjxkbfcrxkjtgf`.
   - Staging: `UpStatus Staging`, ref `akbgmmpnnpwcwgcfrltw`.
5. Determine a versão oficial lendo o manifesto e verificando o runtime. Determine a beta atual verificando branches/tags/manifestos e o runtime no projeto/slug definido para aquele ciclo (Staging ou integração de dados reais). Determine a próxima beta sem reutilizar número.
6. Compare tudo com o protocolo. Informe divergências, não invente estado, não comece implementação antes de concluir a contextualização.

## Estado atual verificado em 01/12/2026

- Versão oficial: 3.5.4; Production `upstatus` v9 ACTIVE, source hash `8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609`.
- Candidate atual: `3.5.5-beta.2`, branch `beta/3.5.5-beta.2-instant-library-toolbar-and-staging-sync`, PR #200 Draft. A validação GitHub Actions #2491 passou no commit `85346dabfaf7963331401e2f044e99d2f3ab29c4`.
- Runtime Beta2: novo slug `upstatus-355-beta2` v1 ACTIVE no Production `mvjqunhjxkbfcrxkjtgf`, `verify_jwt=false`, source hash `b5920c5fe99aef4bc52c39de75fbd5942603e19de7877626504b45c2af81839a`. `/health`, `/api/update-info`, `/api/members`, `/api/me` e cabeçalho do instalador foram verificados; Production `upstatus` v9/hash original permaneceu intacta.
- Beta2 corrige o alinhamento dinâmico do botão nativo do repositório, abre a biblioteca do cache local antes de refresh em rede e usa filtros locais. A sincronização de cache reaproveita o refresh existente e não cria outro polling loop.
- Interoperabilidade autorizada: a Beta2 usa os dados, Storage e canal Realtime existentes da Production através do slug separado. A função oficial `upstatus` e o instalador oficial não podem ser modificados.
- Proteção de versão: requisições Beta atualizam `client_seen_at`, mas não gravam prereleases em `users.client_version`; a Beta mostra a própria versão localmente e preserva o número oficial dos colegas.
- Beta2 mantém os fixes de foto de perfil e ausência 17:55 da Beta1. Beta1 Staging (`upstatus-355-beta1`, projeto `akbgmmpnnpwcwgcfrltw`) está supersedida porque não via o status/repositório real da equipe; PR #199 continua como registro draft.
- Produção e Staging ACTIVE_HEALTHY. Database Production: 28,219,059 bytes na última leitura (01/12); query de logs de 24h retornou 187,924 edge_logs, 61,075 function_edge_logs e 4,121 function_logs. Quota mensal Free/Log Ingestion não está disponível via conector. O último snapshot histórico informado pelo usuário, 27/11, era 53%, não atual.
- Nenhuma migration, exclusão de dados, alteração de policy/bucket, loop de polling novo ou subscription Realtime adicional foi introduzido. Teste manual e aprovação para release estável permanecem pendentes.
## Estado anterior verificado em 30/11/2026


- Versão oficial: 3.5.4, estável e sem sufixo prerelease. Production upstatus v9 ACTIVE, verify_jwt=false, hash 8683116eb3f13d64fbd9506b0c8bc63c32d38729da36c75902ae7fb99d3bd609.
- Instalador oficial: https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js. O GET servido confirma @version 3.5.4, namespace upseller e o updater oficial.
- Verificação de runtime: /health e /api/update-info retornam 3.5.4; /api/members lista Ricardo, Lohan e Guilherme; /api/me sem sessão permanece não autenticado.
- PR #198 promovida/mesclada em master como commit 588de5dfb9317500877a656355452abbef0fa7d0. GitHub Actions master #2479 passou: https://github.com/Reekyi/UpStatus/actions/runs/46508917345.
- Beta 3.5.4-beta.7 foi testada e aprovada por Ricardo antes da promoção. O runtime separado upstatus-354-beta7 v2 ACTIVE continua disponível como referência, hash 9a786e332aa8980ec4edba4bd9535856c82daa6d7462bd55ccbb4bfdb91eff8a, namespace upseller-test; não é mais o canal oficial.
- Beta 6 upstatus-354-beta6 v1 permanece no Staging, sem alteração.
- A tabela public.upstatus_saved_items já existe em Production e Staging com RLS e colunas esperadas. Nenhuma migration nova foi executada durante a promoção.
- Próxima beta para um novo ciclo independente: 3.5.5-beta.1. Não reutilizar números do ciclo 3.5.4.
- Quota atual não foi disponibilizada pelas ferramentas. Último snapshot histórico em 27/11/2026: Log Ingestion 53% (0,53/1 GB), Egress 11,2%, DB 7,6%, Storage 0%, Log Query 1,37%. Trate como histórico, não leitura atual.
## Checkpoint histórico de 27/11/2026 (não usar como estado atual)
- Oficial até a última verificação: **3.5.0**; a promoção estável aprovada para **3.5.2** aguarda a execução/verificação do workflow de produção.
- Candidata ativa em desenvolvimento: **3.5.1-beta.2**, branch `beta/3.5.1-beta.2-agenda-status-mirror`.
- A candidata foi projetada para uma nova função dedicada `upstatus-351-test` no projeto de produção, compartilhando dados reais, mas mantendo namespace, storage e rota próprios.
- Install URL prevista: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-351-test/upstatus.user.js`.
- A oficial `upstatus` v6 e a Beta 5 de produção `upstatus-test` v4 devem permanecer intocadas.
- Versão oficial anterior: **3.4.9**.
- Isso é um checkpoint, não substitui a consulta ao estado atual do GitHub e Supabase.

## Função de teste Beta 5, mantida separada da versão oficial
- Branch Beta 4: `beta/3.5.0-beta.1-remove-lucca-ycaro`.
- TEST function: `upstatus-test`, implantação dedicada no projeto original `mvjqunhjxkbfcrxkjtgf`.
- Install/test URL: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus-test/upstatus.user.js`.
- O beta compartilha banco, Storage, tópico Realtime e coordenação de ringtone com a instalação oficial, para que status, chat, anexos e chamadas cruzem versões.
- A função oficial `upstatus`, o userscript estável, o namespace `upseller` e o prefixo de armazenamento local estável permanecem intactos.
- O namespace e prefixo locais do beta são separados. A API beta filtra os usuários expostos para Ricardo, Lohan e Guilherme.
- O projeto Staging `akbgmmpnnpwcwgcfrltw` existe, mas não é o destino runtime desta beta integrada.

## Registro de integração Beta 5 (manual acceptance concluída)
- Branch: `beta/3.5.0-beta.5-realtime-native-status`; PR #184 foi mesclada em `master` como commit oficial `a9019ada2ab4dae05540520eda04211b38a301c7`.
- A Beta 5 foi validada por Ricardo: alteração do próprio status e alteração remota no Sale Smartly do Guilherme funcionaram sem F5.
- A função beta `upstatus-test` permanece separada e ACTIVE no projeto `mvjqunhjxkbfcrxkjtgf`, deployment version 4, `3.5.0-beta.5`, hash `71c0446cfb0608b831088f8782f883198758561f809c496e82f0ed7c77f798b7`.
- A função oficial `upstatus` foi promovida a deployment version 6, ACTIVE, e serve oficialmente `3.5.0`; health e update-info confirmaram a versão. Usuárioscript estável tem namespace `upseller`; beta mantém `upseller-test`.
- A oficial inclui avisos temporários com timeout de 3 segundos e animação fade/slide; indicador persistente de conexão do Sale Smartly permanece visível.
- Validação GitHub Actions: PR run #2362 aprovada e master post-merge run #2363 aprovada.
- Snapshot de quotas antes do deploy oficial: Egress 0.56/5 GB; DB 38/500 MB; MAU 0/50.000; Storage 0/1 GB; Log Ingestion 0.53/1 GB (53%); Log Query 1.37/100 GB. Não há leitura pós-deploy.

## Processo obrigatório
Por padrão, toda alteração começa em beta no Staging. Quando Ricardo solicita integração com a equipe real, pode ser usada a função separada `upstatus-test` dentro do projeto de produção, com autorização explícita e mantendo a função estável `upstatus` intocada. A versão oficial só muda após aprovação explícita de Ricardo. Beta rejeitada não reutiliza número. Execute build, validações, testes de regressão, revisão de diff e verificação do deploy antes de entregar a beta. Só depois do aceite explícito promova para oficial.

## Proteção do limite gratuito Supabase
O plano é Free e o usuário exige não exceder os limites. Leia a seção “Supabase Free-plan quota protection” no protocolo. Último snapshot enviado em 27/11/2026 antes do deploy oficial: Egress 0.56/5 GB; Database 38/500 MB; MAU 0/50.000; File Storage 0/1 GB; Log Ingestion 0.53/1 GB (53%); Log Query 1.37/100 GB. Um snapshot anterior no mesmo dia mostrava Log Ingestion em 45%. Logs seguem como principal ponto de atenção.
- Sem logs de sucesso por request/mensagem/heartbeat ou loops; sem dumps de log largos; sem polling desnecessário.
- Nunca incluir conteúdo de chat, PII, tokens, credenciais ou payloads sensíveis nos logs.
- Restringir consultas de log por serviço e janela de tempo.
- Avaliar impacto de cada alteração em banco, egress, storage, log ingestion e log query.
- Aplicar os limites de alerta/parada definidos no protocolo. Se não for possível confirmar o consumo e a mudança puder aumentá-lo materialmente, não faça deploy sem um snapshot recente.
- Não criar projeto ou branch Supabase com custo sem autorização explícita.

## Resumo obrigatório antes de trabalhar
Apresente: versão oficial, beta ativa, próxima beta, branch/commit, status Staging, status Produção, consumo/risco de quotas, divergências e próximo passo seguro.

Se o chat não tiver acesso real ao GitHub/Supabase, diga isso claramente e peça que o usuário conecte ou forneça acesso. Nunca finja que leu os dados.


## Candidata 3.5.1-beta.1 (ciclo de correções de 27/11/2026)
- Branch: beta/3.5.1-beta.1-ui-fixes.
- Destino exclusivo: Staging akbgmmpnnpwcwgcfrltw, função upstatus-test.
- Install URL: https://akbgmmpnnpwcwgcfrltw.supabase.co/functions/v1/upstatus-test/upstatus.user.js.
- A Beta 5 no projeto de produção continua como referência de integração em tempo real e não deve ser substituída por esta beta isolada.
- Não modificar a função upstatus de produção, a função upstatus-test de produção, nem a função upstatus do Staging.
- O ciclo cobre allowlist da equipe, arte da tela vazia, rodapé de atualização, controles de chamada no tema claro e botão de cancelar gravação.
- Sem migrações ou exclusões de dados; o histórico existente permanece preservado.

### Deployment checkpoint 3.5.1-beta.1
- GitHub Actions validation run #2367 passed.
- Staging `upstatus-test` deployment version 8 is ACTIVE; source hash `66451104ef80f36919d19bc34e9628eb52d3b23446a354fa83a7a74924afc130`.
- Runtime health/update-info and served userscript header were checked; `/api/members` returns only Guilherme, Lohan and Ricardo.
- Production stable `upstatus` v6 and production `upstatus-test` v4 remain unchanged. Ricardo's manual acceptance is still pending.


## Beta 2 — regras de negócio e destino
- Sale Smartly é a fonte da verdade para Online/Ocupado/Ausente. O backend deve rejeitar status POST sem confirmação explícita após a ação nativa ter sido aceita.
- O observador de Pinia deve espelhar alterações diretas do Sale Smartly; ações disparadas pelo UpStatus precisam ser marcadas para não gerar eco.
- A agenda é visível para Ricardo, Guilherme e Lohan. Cada um só edita seu próprio almoço (12h ou 13h). Todos veem treinamentos e Aulão, mas somente Ricardo pode editar essas atribuições.
- Quatro slots diários começam vazios: 10h, 11h, 15h e 16h. Slot vazio não afeta nenhuma fila. Aulão tem responsável semanal, segunda a sexta, 15h–17h. Sem ativação de entrada automática; fim do expediente em dias úteis às 18h.
- Ao voltar de suspensão, o sistema calcula o estado desejado atual, sem reproduzir tarefas passadas. A ação só ocorre com a sessão Sale Smartly do próprio usuário ativa.
- Destino de runtime: função nova `upstatus-351-test`, projeto `mvjqunhjxkbfcrxkjtgf`. Ela compartilha DB/Storage/Realtime de produção para testar chat, fotos e chamadas reais. Não substituir stable `upstatus` nem a Beta 5 `upstatus-test`.

### Beta 2 deployment verification
- GitHub Actions validation run #2372 passed, including schedule regression tests.
- Production project function `upstatus-351-test` is deployment v1 ACTIVE, `verify_jwt=false`, source hash `65f799972b086081304e1e0895b41f2ce385c61b46545bb43f231d42ff8ae2af`.
- `/health`, `/api/update-info`, served userscript header and `/api/members` were verified. The served script reports `3.5.1-beta.2`, namespace `upseller-test`; member API lists only Guilherme, Lohan and Ricardo.
- Stable production `upstatus` v6 and existing Beta 5 `upstatus-test` v4 remain unchanged. Manual testing by Ricardo is pending.

## Promoção aprovada 3.5.2
- Branch: `release/3.5.2-agenda-status-mirror`.
- Versão estável aprovada por Ricardo: `3.5.2`, sem sufixo beta.
- Installer oficial: `https://mvjqunhjxkbfcrxkjtgf.supabase.co/functions/v1/upstatus/upstatus.user.js`.
- Manter o artefato de regressão Beta 2 em `3.5.1-beta.2` e a função dedicada `upstatus-351-test`; o build estável não deve sobrescrevê-la.
- O Aulão permanece atribuído durante toda a semana, inclusive sábado e domingo, pois usa a segunda-feira como chave semanal. Uma nova atribuição começa na segunda-feira seguinte.
- A validação inclui a compatibilidade da comparação de versão com instalações 3.4.7, 3.4.8 e 3.5.0.
- O ajuste geral dos controles de chamada no Modo Claro continua pendente e não deve ser descrito como corrigido nesta versão.
- Após a execução do workflow, atualizar este checkpoint com versão/hash do runtime, health, updater e status dos projetos.
