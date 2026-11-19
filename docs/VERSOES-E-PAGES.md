# Distribuição e publicação

## Fonte pública

Consultar o endpoint latest de Monalisa-Sistemas/MonaSync-Updates ao abrir a página. Usar o instalador cujo nome corresponda exatamente a MonaSync-Setup-{versão}.exe. A listagem de histórico aceita versões estáveis do aplicativo com instalador correspondente. O repositório de distribuição também pode conter releases do Print Agent. [GitHub Releases API](https://docs.github.com/en/rest/releases/releases)

Versão, tamanho e notas vêm da release pública. Exibir datas em America/Sao_Paulo. O navegador lê metadados públicos sem credenciais. Se a consulta falhar, encaminhar o visitante à release estável oficial. Uma cópia inicial das notas permite consultar o histórico durante indisponibilidade da API e deve ser identificada nesse estado.

## Prévia e publicação

Servir a pasta public por HTTP. Ela contém os arquivos distribuíveis e usa caminhos relativos compatíveis com o subdiretório do GitHub Pages.

Depois da aprovação visual, enviar a revisão aprovada ao repositório MonaSync-Site e selecionar GitHub Actions como fonte do Pages. Executar o workflow de publicação manualmente. Ele publica somente public. Futuras releases do aplicativo entram pela API e dispensam uma nova implantação do site.

Conferir o link do instalador, ausência de rolagem horizontal, pausa da cena, navegação por teclado e uma nota expandida em cada revisão.
