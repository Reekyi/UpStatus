# UpStatus Arcade beta 3.6.2-beta.6

## Escopo deste primeiro teste

Esta beta adiciona o Arcade ao Chat da equipe, com abertura secreta, painel compacto, salas públicas e privadas, convites e o primeiro jogo multiplayer: Jogo da Velha para duas pessoas.

Os outros jogos planejados (cartas, desenho e adivinhação, forca e Stop) ainda não fazem parte desta versão.

## Entrada

- Digite `/arcade` no campo de mensagem e pressione Enter. O comando é interceptado e não aparece no histórico do chat.
- Ou clique cinco vezes no título `Chat da equipe`.

## Fluxos para validar

1. Abra o Arcade e crie uma sala pública. Uma segunda pessoa deve encontrá-la no lobby e entrar.
2. Crie uma sala privada escolhendo um colega. A pessoa convidada deve aceitar ou recusar o convite.
3. Jogue alternando os turnos. O tabuleiro e a vez devem atualizar para ambos os jogadores.
4. Minimize pelo botão `×` ou clicando fora do painel. O jogo deve continuar ativo e o indicador perto do campo de mensagem deve restaurar o painel.
5. Atualize a página durante uma partida, abra o chat novamente e confira se a sala é recuperada.
6. Use `Sair da partida` para encerrar sua participação.

## Isolamento

- A beta usa exclusivamente o projeto Supabase **UpStatus Staging** e a Edge Function `upstatus-362-beta6`.
- As salas ficam na tabela `upstatus_arcade_rooms`, com acesso somente pelo backend autenticado do UpStatus.
- O userscript beta usa namespace e prefixo de armazenamento próprios. A instalação estável 3.6.1 e seus dados não são alterados por esta funcionalidade.
- Esta versão não altera o chat existente nem as rotinas de status.

## Observação de teste

A validação automatizada cobre o build, a sintaxe do userscript, o isolamento do ambiente beta e regressões estáticas do chat. A sincronização real entre colegas, convites, retomada após F5 e a experiência no navegador ainda precisam de teste manual com duas contas da equipe.
