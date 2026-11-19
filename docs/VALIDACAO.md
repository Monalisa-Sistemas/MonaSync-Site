# Validação da prévia local

Revisão realizada em Chromium no Windows, com a pasta `public/` servida por HTTP e o canal público do MonaSync consultado pelo navegador. Este registro separa o comportamento observado na página integrada dos números de orçamento definidos na especificação.

## Percurso testado

| Ação | Evidência observada |
| --- | --- |
| Abrir a página | Os três links de download resolveram para o mesmo arquivo MonaSync-Setup-1.1.82.exe. A release reportou 173.741.382 bytes. O endpoint público do executável respondeu HTTP 200 à consulta HEAD. |
| Repetir uma venda | O PDV 02 registrou o primeiro item, atualizou o total para R$ 24,90, concluiu a venda #1042 e enviou o cupom. O MonaSync passou de aguardando para recebendo e, finalmente, venda recebida. |
| Pausar durante o envio | A posição do recibo na curva permaneceu idêntica durante a pausa e a animação chegou ao destino após retomar. |
| Alterar largura da abertura | As extremidades da curva coincidiram com os pontos médios das portas de origem e destino dentro da tolerância de 0,6 px CSS em 320, 390, 768, 1024 e 1440 px. |
| Acompanhar o console no desktop | A rolagem centralizou cada capítulo e alterou o painel correspondente. O retorno à primeira etapa permitiu trocar novamente o alcance da configuração. |
| Escolher apenas PDV 02 | A distribuição identificou os demais terminais fora do envio e o histórico mostrou uma única linha. |
| Voltar a Todos os PDVs | A etapa final apresentou três confirmações. |
| Alternar as quatro integrações | Cada seleção exibiu a descrição daquele sistema. A revisão geométrica do mapa conferiu as cinco rotas e as oito portas físicas dos chips. |
| Abrir uma rotina pelo teclado | Enter no resumo abriu o detalhe. O controle permaneceu acessível quando a fotografia já havia terminado sua entrada. |
| Abrir uma nota anterior | A segunda release expandiu e apresentou seu conteúdo. |
| Revisar checks e expansores | A revisão de geometria mediu os centros dos três monitores, do selo e dos seis expansores a 100%, 125% e 200% de zoom CSS. O desvio medido nos dois eixos foi zero. |

Os detalhes das coordenadas dos ícones e das conexões estão em [Demonstração](DEMONSTRACAO.md) e [Integrações](INTEGRACOES.md).

## Estados alternativos

- **Sete larguras.** A página integrada foi exercitada em 320, 390, 700, 768, 900, 1024 e 1440 px. A largura do documento coube na janela em todos os casos.
- **Movimento reduzido.** Em viewport móvel de 390 px, o pôster apareceu, a moldura do console ficou estática e os controles permitiram navegar entre envio e confirmação.
- **JavaScript desativado.** Os três painéis explicativos permaneceram legíveis e o link de download tinha como destino a release oficial.
- **WebGL indisponível.** O navegador conservou o pôster e a página continuou utilizável.
- **API com HTTP 403.** A página sinalizou o uso das notas locais e os links de download voltaram à página oficial de releases.
- **Nova versão simulada.** A alteração de 2.1.0 para 2.1.1 na resposta de teste atualizou a ficha de versão e a URL do instalador após nova consulta. Entradas de Print Agent e pré-lançamento foram excluídas.
- **Subdiretório do Pages.** A página abriu com o prefixo local simulado `/MonaSync-Site/`. A imagem da abertura, os scripts e o painel inicial carregaram corretamente.
- **Erros de execução.** No percurso integrado, o monitor do navegador registrou zero exceções não tratadas e zero respostas locais de erro HTTP.

## Volume de recursos

A abertura em janela de 1280 × 800 carregou aproximadamente 266 kB da origem local no ensaio. A medição soma `encodedBodySize` dos recursos locais e do documento até a primeira apresentação das notas, com a pasta servida por Python. O valor exclui respostas da API GitHub, cabeçalhos, o executável e a gravação de revisão. Cache, resolução e proximidade das imagens com a área visível afetam a medição.

A pasta de publicação ocupa aproximadamente 412 kB e inclui as alternativas de imagem para tamanhos diferentes, as duas fontes, os arquivos de licença e a cópia das notas. A página escolhe a resolução do fundo pelo tamanho de tela. As três fotografias operacionais usam carregamento tardio. Os vídeos de referência, as pranchas FFmpeg e o vídeo de aprovação ficam fora desta pasta.

## Contraste de pares planos

Os valores abaixo foram calculados com luminância relativa sRGB. Eles verificam pares selecionados, além das amostras da pesquisa.

| Texto | Fundo | Relação |
| --- | --- | --- |
| Branco quente #F3F1EC | Carvão #101213 | 16,64:1 |
| Tinta #1C170E | Botão #F3A948 | 8,98:1 |
| Título #222523 | Papel #F3F2EC | 13,80:1 |
| Texto do mapa #B2B8AA | Fundo #101311 | 9,20:1 |
| Retorno #98D6A1 | Console #171B1B | 10,31:1 |

## Limites da revisão

Os tamanhos de telefone foram emulados em Chromium. A sessão não incluiu Safari em iPhone físico, auditoria completa com leitor de tela ou medição de FPS em hardware de caixa. A disponibilidade do executável foi verificada por metadados públicos e resposta HTTP. A instalação do aplicativo não faz parte do ensaio do site.

A revisão permanece local para aprovação visual. A publicação e a conferência da URL real do GitHub Pages pertencem à etapa posterior descrita em [Versões e Pages](VERSOES-E-PAGES.md).
