# UpStatus Arcade beta 3.6.2-beta.7

## O que mudou nesta beta

O Arcade agora abre dentro da largura do Chat da equipe, em um painel compacto posicionado acima do campo de mensagem. O painel não empurra o compositor para o lado. Ao minimizar ou clicar fora, a partida continua ativa e um indicador discreto permite restaurá-la.

A sala possui saída explícita. O botão **Sair da sala** remove o participante e libera a interface para voltar ao lobby, inclusive quando a partida já foi encerrada pelo outro jogador.

Cinco jogos estão disponíveis:

- **Jogo da Velha:** dois jogadores, turnos alternados.
- **Forca:** dois ou três jogadores, letras compartilhadas e limite de erros.
- **Stop:** dois ou três jogadores, letra comum, cinco categorias, envio de respostas e botão STOP. A pontuação automática confere a letra inicial e duplicidade: 10 pontos para resposta válida única, 5 para resposta repetida e 0 para vazia ou fora da letra.
- **Desenho:** uma pessoa desenha em um canvas e as demais tentam adivinhar. Os traços ficam sincronizados na sala.
- **Cartas:** jogo de cartas inspirado em UNO, com cores, números e cartas especiais simplificadas. Cada participante recebe apenas a própria mão.

## Entrada

- Digite `/arcade` no campo de mensagem e pressione Enter. O comando é interceptado e não aparece no histórico.
- Ou clique cinco vezes no título `Chat da equipe`.

## Salas

- **Públicas:** aparecem no lobby e colaboradores podem entrar.
- **Privadas:** escolha um ou mais colegas no seletor de convites. No Windows, use Ctrl para selecionar mais de um; no macOS, Command.
- Os jogos suportam dois participantes ou até três, conforme indicado na seleção do jogo.
- Atualizar a página deve recuperar a sala em andamento. Minimizar o painel não encerra a partida.

## Roteiro de teste da equipe

1. Todos instalam a beta 3.6.2-beta.7.
2. Digitem `/arcade` dentro do Chat da equipe.
3. Confiram se o painel abre acima do campo de mensagem e se não desloca o compositor para a esquerda.
4. Criem uma sala pública e entrem nela com outra conta.
5. Criem uma sala privada e testem aceitar e recusar convites.
6. Testem os cinco jogos, alternando os participantes.
7. Durante uma partida, minimizem o painel, cliquem no indicador e atualizem a página.
8. Usem **Sair da sala**. A pessoa deve conseguir retornar ao lobby mesmo depois de uma partida encerrada.

## Isolamento e segurança

- Esta versão usa exclusivamente o projeto **UpStatus Staging** e a Edge Function `upstatus-362-beta7`.
- As salas ficam em `public.upstatus_arcade_rooms`, com RLS habilitado. O navegador usa apenas a API autenticada do UpStatus; não recebe a chave service role.
- A tabela possui limites por jogo e a API valida as ações antes de persistir as jogadas.
- O userscript de teste tem namespace e prefixo de armazenamento próprios.
- A versão oficial 3.6.1 e a Edge Function de produção permanecem inalteradas.

## Verificações

A validação automatizada do repositório passou para a beta 3.6.2-beta.7. O endpoint `/health` e o manifesto de atualização da função beta também foram verificados após o deploy.

A sincronização real com duas ou três pessoas, a experiência visual em diferentes tamanhos de janela e a recuperação de partidas devem continuar sendo testadas manualmente pela equipe.
