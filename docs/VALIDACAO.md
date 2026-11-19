# Validação da prévia cinematográfica

Verificação local de 19 de novembro de 2026. O Chromium abriu o arquivo pelo disco, a raiz do servidor HTTP e o caminho de projeto simulado do Pages. As capturas de aprovação usam janelas de 1440 × 900 e 390 × 844. A gravação local percorre a abertura, uma venda ilustrativa, as três etapas de parametrização, o mapa e a tabela de vendas.

## Abertura e nitidez

| Ensaio | Resultado |
| --- | --- |
| Arquivo aberto pelo Explorador | Os três scripts clássicos carregaram. O navegador desenhou o núcleo, o Gestores e os dois PDVs. O nome Gestores ficou dentro do quadro. |
| Enquadramentos da câmera | Conferidos os quatro rótulos em três posições de câmera, em 320, 390, 700, 768, 1024, 1440, 1706 e 2048 px. Todos permaneceram dentro da instalação e da largura visível. |
| Nome MonaSync durante o movimento | O material da tampa está livre de texto rasterizado. O navegador desenha o nome em Manrope e o posiciona na projeção do núcleo. A inspeção confirmou ausência de transformação CSS nos quatro nomes nas três posições. |
| Venda ilustrativa | O botão Venda inicia o registro no PDV 02. O cupom percorre o ramal de retorno e a legenda identifica a venda #1042 recebida por R$ 24,90. |
| Pausa e retomada | O contador de chamadas de desenho permaneceu constante na pausa manual e depois de sair da janela. Voltou a avançar ao reproduzir e ao retornar à abertura. |
| Sem WebGL | A imagem local de reserva decodificou e permaneceu visível. O ensaio de perda e restauração de contexto alternou de canvas para pôster e de volta para canvas. |
| Movimento reduzido | O telefone abriu com o pôster e os nomes da cena. Ao ativar a preferência numa página aberta, o pôster e a identificação MonaSync ficaram visíveis. A escolha de Venda exibiu o recebimento. |
| JavaScript desativado | O arquivo local apresentou o pôster, as notas de referência e três controles do formulário de download. |

## Demonstração, integrações e rotinas

- A rolagem de configuração a distribuição e confirmação, seguida pelo percurso inverso, mudou o painel em ambos os sentidos. A escolha individual ativou apenas o ramal do PDV 02 e uma entrada de histórico. A escolha geral apresentou os três destinatários.
- Os cinco seletores de integração atualizaram a explicação correspondente. O SVG principal ficou sem rotação nem escala CSS em todas as seleções. O movimento ficou no equipamento escolhido e no pulso da rota.
- As três rotinas foram verificadas em 320, 390, 768 e 1440 px. Nas vendas, a menor separação entre o final do selo Emitida e o início do número fiscal foi de 22 px no painel e 30 px na ampliação. O diálogo manteve a disposição no zoom de 125% e 200%. Escape devolveu o foco ao controle de abertura.
- O site abriu no prefixo local simulado /MonaSync-Site/. A revisão integrada encontrou zero exceções JavaScript não tratadas e zero respostas HTTP locais de erro. A largura total do documento coube nas janelas verificadas.

## Download e histórico

A consulta ao canal real identificou o executável estável MonaSync-Setup-1.1.82.exe com 173.741.382 bytes. Seu endpoint respondeu HTTP 200 por HEAD. O navegador apresentou a mesma versão nos três botões. Durante o limite anônimo HTTP 403 da API, a página identificou a referência e manteve o executável correto. As três notas permaneceram disponíveis inclusive ao abrir o arquivo local.

O ensaio controlado incluiu outro produto, uma tag sem instalador completo, paginação e uma versão nova publicada durante a sessão. A revisão completa, com os critérios de elegibilidade e atualização da aba, está em [Versões e Pages](VERSOES-E-PAGES.md).

## Volume da distribuição

A pasta public contém aproximadamente 723 kB em disco, incluindo as duas fontes, licenças e recursos de referência da primeira composição. O pôster de desktop ocupa cerca de 133 kB e o móvel cerca de 30 kB. O navegador escolhe uma variante antes de receber o primeiro quadro WebGL. A geometria é construída localmente. Os vídeos MP4 e as pranchas de pesquisa ficam fora da distribuição.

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

O destino aprovado para publicação é Monalisa-Sistemas/MonaSync-Site. A configuração e os critérios de distribuição estão em [Versões e Pages](VERSOES-E-PAGES.md).
