# Releases do MonaSync e distribuição pelo Pages

## Canal do produto e destino do site

| Repositório ou destino | Papel |
| --- | --- |
| Monalisa-Sistemas/MonaSync-Updates | Canal público de distribuição. A API GitHub identifica as versões, e os assets públicos fornecem o instalador do Windows e as notas do aplicativo. |
| Monalisa-Sistemas/MonaSync | Código do produto. O site usa somente recursos públicos no navegador. |
| Monalisa-Sistemas/MonaSync-Site | Repositório autorizado para hospedagem pública do site. O workflow de Pages publica somente a pasta public. |

O workflow existente publica a pasta `public/` com acionamento manual. O desenvolvimento e os ensaios desta revisão ocorrem em localhost. A configuração do destino do site não altera o repositório que hospeda os binários.

## Escolha da versão

A versão mais recente é a **maior versão semântica estável do MonaSync com instalador completo elegível**. Publicar posteriormente outro produto ou uma correção de ramo antigo não desloca uma versão superior do aplicativo.

1. Percorrer o índice público de tags do canal em páginas de até 100 entradas. Seguir a paginação indicada pelo GitHub. Quando uma página cheia chega sem o cabeçalho de paginação, verificar a página seguinte.
2. Selecionar as tags que seguem o contrato atual do produto, `X.Y.Z` ou `vX.Y.Z`. Desduplicar os nomes e ordenar os três componentes em ordem numérica decrescente. A versão 1.12.0 vem antes de 1.9.0.
3. Consultar as releases das tags candidatas em lotes de até três, em ordem de versão. Uma tag sem release pública pode retornar HTTP 404. Nesse caso, seguir para a próxima.
4. Conferir o nome da tag devolvida, a data de publicação, os indicadores de rascunho e de pré-lançamento. A versão calculada para o arquivo omite o prefixo `v`.
5. Procurar o asset `MonaSync-Setup-X.Y.Z.exe`, já no estado `uploaded`, com tamanho positivo. A URL precisa corresponder ao host GitHub, à organização, ao repositório, à tag e ao nome exatos daquele instalador.
6. Reter até três versões distintas. A primeira alimenta os três botões de download, o selo de versão e os dados do pacote. As três alimentam as notas.
7. Se uma consulta anterior à primeira versão elegível falhar por limite da API ou indisponibilidade, a atualização passa para a última confirmação disponível. Se a falha ocorrer depois de confirmar a primeira versão, a interface pode oferecer o instalador atual e exibir as notas já obtidas.

Essa estratégia consulta um índice compacto de nomes antes de pedir as releases completas. Na revisão, o canal tinha 92 tags. O índice íntegro tinha aproximadamente 42 kB de JSON descomprimido. A listagem integral de todas as releases, com metadados de assets e corpos, ultrapassava 1 MB. [Paginação da API GitHub](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api) · [API de releases por tag](https://docs.github.com/en/rest/releases/releases#get-a-release-by-tag-name)

## Atualização em uso

O navegador faz uma consulta ao abrir a página. A volta para uma aba visível e o clique comum em baixar podem revalidar após 60 segundos desde a consulta anterior. Uma aba deixada em primeiro plano também verifica o canal a cada cinco minutos. Os disparos simultâneos compartilham a consulta em andamento.

Os três controles são botões de formulário nativos. Ao passar o ponteiro, o navegador mantém a barra de destino livre. Clique, Enter ou Espaço iniciam a mesma ação de download. O endereço local baixar.html também pode ser aberto diretamente e consulta o mesmo canal. Se uma atualização periódica trouxer as mesmas notas, os painéis expandidos permanecem abertos.

## Download em situações alternativas

| Situação | Comportamento visível |
| --- | --- |
| Outra família de produto publicada no canal ou marcada como latest | Continua a pesquisa das tags elegíveis. O executável corresponde à release de MonaSync validada. |
| ZIP, delta, Print Agent, tamanho zero, asset ainda em processamento ou URL divergente | Descarta a candidata e continua em ordem de versão. |
| Canal consultado até o fim e sem instalador elegível | Os botões ficam desativados e a página informa a indisponibilidade do download. |
| Erro ou limite da API depois de uma consulta completa | Mantém o resultado confirmado na sessão. |
| Falha da API na primeira carga | Exibe o número da versão de referência e oferece seu executável oficial. As notas correspondentes são lidas de `notes.json`. |
| JavaScript desativado ou falha simultânea das consultas | Os três botões enviam para baixar.html, cujo redirecionamento em noscript aponta para o instalador de referência conferido. O botão de repetição permite tentar novamente. O selo inicial apresenta o número da versão. |

A referência incluída na V2 é a release 1.1.82, com executável de 173.741.382 bytes e URL de download verificada por HTTP HEAD. O tamanho é exibido em MB decimais com separador de pt-BR. Renovar essa referência em futuras revisões do site significa verificar novamente o arquivo, seu tamanho e a tag e atualizar a tag de referência do formulário principal e a página baixar.html, a identificação estática e os três registros de notas locais. A consulta dinâmica acompanha as publicações novas independentemente dessa manutenção. [Release de referência](https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases/tag/1.1.82)

## Notas e conteúdo local

As entradas do histórico carregam tag, versão, data, texto, tamanho e URL do instalador. O componente abre a versão mais recente em primeiro lugar. Os resumos preservam a estrutura de listas e parágrafos do corpo público e usam nós DOM de texto. As datas usam pt-BR no fuso America/Sao_Paulo.

O HTML já contém os três painéis de referência para acesso pelo arquivo local e com JavaScript desativado. A cópia local em notes.json contém notas de três releases cujo instalador foi conferido. Os URLs usam a mesma correspondência de tag e nome da consulta dinâmica, e a primeira entrada precisa corresponder à referência do HTML. As notas exibem as mudanças do produto. O site omite referências à hospedagem, à assinatura Authenticode e ao hash de distribuição tanto no histórico dinâmico quanto na cópia estática.

## Prévia e aprovação

Na raiz do site, executar `python -m http.server 4173 --bind 127.0.0.1 --directory public`. Os caminhos relativos do HTML, fontes, imagens, scripts e `notes.json` permitem o funcionamento sob o subdiretório de um repositório Pages.

A publicação aprovada utiliza o workflow manual da branch main de Monalisa-Sistemas/MonaSync-Site. O artefato contém somente public/. Os executáveis continuam no canal de distribuição. [GitHub Pages com workflow próprio](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Resultado da verificação local da V2

- A consulta real de leitura confirmou 92 tags no canal e identificou o executável da versão 1.1.82. O endpoint público desse executável respondeu HTTP 200 por HEAD. O ensaio não executou o binário.
- A API anônima devolveu HTTP 403 durante a revisão. O navegador abriu a página normalmente, identificou o instalador como versão de referência e recuperou as três notas locais.
- O cenário paginado colocou cem tags de outro produto na primeira página e candidatos válidos e inválidos na segunda. O primeiro instalador escolhido correspondia à tag v2.10.1. O nome recebido pelo fluxo de download do Chromium foi MonaSync-Setup-2.10.1.exe. A listagem posicionou 1.12.0 antes de 1.9.0.
- Após mudar a resposta de teste para 2.10.2, avançar o relógio da aba aberta cinco minutos atualizou os metadados e o endereço do executável. O repositório e os arquivos servidos permaneceram os mesmos durante a simulação.
- Os ensaios cobriram falha ao buscar uma release anterior, canal sem instalador elegível, indisponibilidade depois de uma confirmação e navegação com scripts desativados. As requisições observadas no ensaio não incluíram o endpoint genérico de latest.
