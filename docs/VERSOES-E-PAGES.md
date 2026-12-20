# Releases do MonaSync e distribuição pelo Pages

## Canal do produto e destino do site

| Repositório ou destino | Papel |
| --- | --- |
| Monalisa-Sistemas/MonaSync-Updates | Canal público de distribuição. A API GitHub identifica as versões, e os assets públicos fornecem o instalador do Windows e as notas do aplicativo. |
| Monalisa-Sistemas/MonaSync | Código do produto. O site usa somente recursos públicos no navegador. |
| Monalisa-Sistemas/MonaSync-Site | Repositório autorizado para hospedagem pública do site. O workflow de Pages publica somente a pasta `out/`. |

A publicação do site é manual e independente da distribuição do produto.

## Escolha do instalador

O atalho da página inicial e os três botões de recursos levam a `baixar.html`. Cada abertura e cada clique em **Tentar novamente** consultam [a versão atual do canal](https://api.github.com/repos/Monalisa-Sistemas/MonaSync-Updates/releases/latest). A consulta usa `no-store` e um parâmetro de tempo para evitar respostas de uma tentativa anterior. Uma consulta em curso bloqueia cliques repetidos.

Para publicar uma atualização do MonaSync, envie o instalador completo antes de tornar pública a release estável e marque-a como `latest`. O site passa a consultar a nova versão sem edição ou republicação. Mantenha as releases do Print Agent fora de `latest`. Se o agente ocupar esse lugar, o site pesquisa as tags do MonaSync em ordem numérica.

A tag deve ter o formato `X.Y.Z` ou `vX.Y.Z`. A release precisa estar publicada, com data válida, sem indicação de rascunho ou pré-lançamento. O arquivo `MonaSync-Setup-X.Y.Z.exe` deve estar concluído, com tamanho positivo e URL exata do repositório oficial para a mesma tag. ZIPs e deltas não são instaladores.

## Quando o site não consegue confirmar a versão

Falha de rede, limite da API, prazo de 6,5 segundos excedido ou resposta inválida levam à [página oficial da versão atual](https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases/latest). Nesse caso, o visitante escolhe o instalador nos arquivos da release. Sem JavaScript, o redirecionamento do HTML e a ação do formulário apontam para essa mesma página. Se o GitHub estiver inacessível, é preciso tentar de novo quando a conexão voltar.

## Notas de versão

A página de recursos consulta as tags em páginas de até 100, ordena as versões numéricas e exibe até três releases distintas com instalador elegível. O histórico é atualizado na abertura, ao voltar à aba após um minuto e a cada cinco minutos em primeiro plano. Os textos são inseridos como nós de texto e as datas usam o fuso de São Paulo.

As notas incorporadas ao HTML continuam disponíveis sem API e são identificadas como histórico local. Nem elas nem o arquivo de notas `notes.json` fornecem destinos de download. Um clique sempre consulta o canal novamente, mesmo se uma versão diferente estiver visível nas notas.

## Verificação e publicação

Com Node 26 e Chrome, execute `npm ci`, `npm run build` e `node --test --test-name-pattern="download|links antigos" tests/story.mjs`. A prévia usa o prefixo `/MonaSync-Site/`. Os testes interceptam as solicitações dos instaladores sem executar binários.

A publicação no Pages usa o workflow manual da branch `main` de Monalisa-Sistemas/MonaSync-Site. Um push isolado mantém a implantação anterior. [GitHub Pages com workflow próprio](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
