# Versões, download e GitHub Pages

## Repositórios e responsabilidades

| Repositório | Responsabilidade | Dependência do site |
| --- | --- | --- |
| Monalisa-Sistemas/MonaSync | Desenvolvimento do aplicativo e produção dos binários | Fonte funcional para a redação. O site não acessa este repositório privado no navegador. |
| Monalisa-Sistemas/MonaSync-Updates | Distribuição pública de releases, instaladores completos e notas | Fonte de versão, data, tamanho, texto público e URL do executável. |
| Monalisa-Sistemas/MonaSync-Site | HTML, CSS, JavaScript, fontes e imagens do site | O workflow de Pages envia o conteúdo de `public/`. |
| Monalisa-Sistemas/MonalisaPDVInstall | Site de distribuição do PDV | Referência de organização e hospedagem. Tem ciclo independente. |

## Caminho do clique

1. O HTML já contém um link para a release pública estável. Isso permite chegar ao instalador quando o navegador está sem JavaScript.
2. Ao iniciar, o visitante consulta em paralelo a release marcada `latest` e até 20 itens da listagem pública de releases. A consulta usa a API REST do GitHub, com tempo limite de 6,5 s.
3. A tag deve conter três números de versão separados por ponto. O prefixo `v` é aceito. Drafts e pré-lançamentos são descartados.
4. Para a versão X.Y.Z, localizar o asset chamado exatamente `MonaSync-Setup-X.Y.Z.exe`. Exigir estado `uploaded`, tamanho positivo, data válida e URL correspondente à tag no repositório oficial.
5. Atualizar juntos os links do cabeçalho, da abertura e da ficha Windows. Versão, tamanho e título da ficha usam o mesmo objeto de release.
6. Durante o primeiro minuto da confirmação, o clique normal segue diretamente para o executável. Após esse intervalo, consultar novamente antes de navegar. Retornar a uma aba depois de um minuto também atualiza os dados.
7. Se o canal ficar indisponível, os botões apontam novamente para a release estável oficial. O texto informa a dificuldade de confirmar a versão.

O tamanho é decimal. Um arquivo de 173.741.382 bytes aparece como 173,7 MB em pt-BR. Esse valor serve como exemplo verificado para 1.1.82, e o navegador calcula o valor das versões seguintes a partir dos bytes informados pela API.

## Regras para notas

A página apresenta até três releases do aplicativo. A primeira linha pertence à release estável verificada. A listagem adicional passa pelo mesmo filtro de versão e instalador. A referência à mesma tag é removida do restante do histórico.

Os detalhes preservam parágrafos e listas do corpo da release. O título que repete o nome do produto é omitido. O texto entra por nós DOM e `textContent`. A data é exibida em pt-BR no fuso America/Sao_Paulo, inclusive quando a data UTC já virou para o dia seguinte.

A cópia em `public/notes.json` fornece três entradas locais se o histórico público falhar. A página identifica a cópia. O download continua dependente da validação da release atual ou do redirecionamento à página oficial. Ao renovar a cópia em uma revisão editorial, recolher tag, versão, data ISO e corpo diretamente das releases publicadas.

## Casos que alteram a interface

| Situação | Download | Histórico |
| --- | --- | --- |
| Release estável íntegra com instalador | Executável específico da versão | Release atual e anteriores elegíveis |
| Publicação de uma nova versão íntegra | Novo nome e nova URL após reconsulta | Nova entrada no topo |
| Tag de Print Agent, draft ou prerelease | Página estável oficial se a consulta latest for inelegível | Entrada excluída do histórico do aplicativo |
| Só ZIP, delta, manifesto ou instalador de nome divergente | Página estável oficial | A entrada sem instalador correspondente é excluída |
| Bloqueio da API, falha de rede ou tempo esgotado | Página estável oficial, se o GitHub estiver acessível | Cópia local identificada |
| JavaScript desligado | Link HTML da release estável | Link HTML do histórico completo |

Em um incidente do GitHub, o acesso à própria página de releases também pode falhar. O site não hospeda uma segunda cópia do executável. [Documentação da API de releases](https://docs.github.com/en/rest/releases/releases) · [Canal de distribuição](https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases)

## Prévia, aprovação e primeira publicação

A partir da raiz, executar `python -m http.server 4173 --bind 127.0.0.1 --directory public`. A revisão visual acontece em localhost. Os fontes de pesquisa, pranchas de vídeo e arquivos de documentação ficam fora da pasta de publicação.

Depois da aprovação do usuário, enviar a revisão aprovada para `main` em MonaSync-Site. Em Settings → Pages, escolher GitHub Actions como origem. Executar o workflow manual **Publicar site aprovado** na mesma revisão. A URL esperada usa o subdiretório `/MonaSync-Site/`.

O job baixa o checkout, configura Pages, cria um artefato a partir de `public` e publica esse artefato. As permissões são leitura de conteúdo, escrita de Pages e identificação do deploy. Os caminhos do HTML, CSS, fontes, imagens, scripts e da cópia de notas são relativos para funcionar nesse subdiretório. [Publicar com um workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Rotina posterior

- Release nova do aplicativo com os mesmos contratos públicos — consultar a nova versão no navegador. Nenhuma compilação do site é necessária.
- Alteração visual, cópia ou documentação — revisar localmente, aprovar a revisão e executar o workflow para publicar a pasta distribuível atualizada.
- Conferência após o primeiro deploy — abrir o endereço de Pages em janela privada, conferir o nome do executável com o asset da tag, abrir as notas e verificar a cena com e sem aceleração gráfica.
- Revisão visual com regressão — selecionar a revisão anterior aprovada, restaurar os arquivos do site em uma nova revisão e executar novamente o fluxo manual. A fonte de releases do aplicativo continua independente do deploy do site.
