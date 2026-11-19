# Pesquisa de direção de arte, movimento e produto

Revisão de 18 de novembro de 2026. O objeto de estudo é a experiência de quem precisa instalar o MonaSync e entender o que ele faz entre o Gestores, os pontos de venda e o SincData. A pesquisa orienta quatro momentos da página: reconhecer o produto, experimentar a parametrização, ler uma rota de integração e baixar a versão estável.

## Como foram examinadas as referências

Decodificamos os três MP4 enviados com FFmpeg. Selecionamos nove quadros de cada vídeo pelo índice do frame, com origem em zero. Os intervalos incluem mudanças de assunto, momentos de repouso e retornos a cenas anteriores. Os horários nas pranchas correspondem ao índice dividido por 30 e arredondado a centésimos. Cada figura abre em tamanho maior.

| Vídeo | Resolução codificada | Duração | Quadros presentes na prancha |
| --- | --- | --- | --- |
| Standby | 1280 × 754 | 12,27 s | 12, 49, 103, 148, 192, 222, 257, 299 e 350 |
| Selene | 1280 × 758 | 9,53 s | 9, 35, 65, 94, 119, 149, 175, 218 e 263 |
| Synapse | 960 × 608 | 17,33 s | 15, 76, 127, 158, 203, 247, 288, 364 e 443 |

As observações descrevem o que aparece na gravação. Escala relativa, oclusão e desfoque permitem descrever uma sensação de profundidade. A identificação da biblioteca, da malha original, da curva de easing ou do evento que iniciou a transição exigiria acesso à implementação do autor. Por isso, os tempos das referências e os tempos propostos para o site aparecem em documentos distintos. [Coreografia do MonaSync](ANIMACOES.md)

Para reproduzir, por exemplo, o quadro 119 de Selene e inspecionar as propriedades do arquivo:

```powershell
ffmpeg -i selene.mp4
ffmpeg -i selene.mp4 -vf "select=eq(n\,119),scale=352:-2" -frames:v 1 selene-119.png
```

### Standby — selecionar uma pessoa reorganiza a leitura do catálogo

[![Prancha de Standby. Figuras em fila dão lugar ao detalhe de uma pessoa e depois a uma lupa sobre sua luva.](referencias/standby.webp)](referencias/standby.webp)

| Intervalo observado | Evidência no quadro | Leitura para o MonaSync |
| --- | --- | --- |
| 0,40–1,63 s | As pessoas se sobrepõem sobre marcas de chão em diagonal. A mais próxima é maior e nítida. A coluna de peças à direita continua no mesmo lugar da janela. | A área que identifica a ação pode ficar estável enquanto o elemento escolhido em primeiro plano muda. |
| 1,63–3,43 s | A pessoa em azul cede o primeiro plano à pessoa de casaco verde. As miniaturas de produtos da direita passam a mostrar o conjunto dela. | Uma escolha precisa ter consequência visível. Ao trocar o destinatário de um parâmetro, o resumo deve passar a identificar os caixas abrangidos. |
| 3,43–4,93 s | A fila se dissolve no fundo. A pessoa escolhida conserva a posição e o texto à esquerda passa de título da coleção a dados desse conjunto. | Conservar a identidade do terminal durante a troca de etapa. Isso permite acompanhar o mesmo caixa da configuração até a confirmação. |
| 4,93–7,40 s | A composição fica parada o suficiente para ler as peças. As ações da lista ganham destaque sem lançar novamente a apresentação inteira. | Depois de uma seleção, deixar um estado final legível até a próxima ação do visitante. |
| 8,57–11,67 s | Uma lente circular amplia o ponto sob o cursor, passa da face à luva e sai. A disposição das colunas permanece reconhecível. | O foco local inspira o destaque da rota escolhida no mapa. No toque e no teclado, a seleção deve entregar a mesma informação. |

**O que explica o volume.** A fila converge para a direita. A repetição de figuras, sua redução progressiva e o encobrimento entre silhuetas criam profundidade mesmo no quadro parado. A aprendizagem que cabe em um site de software é a relação entre seleção e detalhe. A atração comercial da referência depende de roupas, coleções e preços, conteúdos que pertencem àquele catálogo. [Vídeo de Standby](https://pub-1e5b4001b36b47e28e6a2fb775966a79.r2.dev/previews/standby.mp4)

### Selene — a escala muda quando entra uma referência de primeiro plano

[![Prancha de Selene. Da névoa surgem o horizonte lunar, a Terra e o astronauta. A cena dá passagem a uma galeria.](referencias/selene.webp)](referencias/selene.webp)

| Intervalo observado | Evidência no quadro | Leitura para o MonaSync |
| --- | --- | --- |
| 0,30–1,17 s | Uma névoa ocupa o centro. O relevo começa a ganhar definição e a Terra aparece acima da linha do horizonte. A navegação superior mantém a leitura. | Construir o fundo da abertura com planos de valores diferentes e proteger o contraste do título durante toda a entrada. |
| 1,17–2,17 s | O relevo toma o terço inferior, a Terra cresce na metade direita e o título atravessa o céu. | Uma peça à direita pode dominar a imagem, desde que o texto ocupe uma área reservada e o botão tenha fundo próprio. |
| 2,17–3,13 s | O título sai, surgem bordas escuras de uma caverna e uma figura humana recorta o horizonte. A aparição dessa figura altera a leitura de escala da Terra. | Dar às setas um contexto de operação. Uma imagem de caixa ao fundo liga o símbolo à loja e separa fundo, objeto e controles. |
| 3,13–3,97 s | Astronauta, horizonte e planeta permanecem reconhecíveis em dois instantes distintos. | Dar tempo de observar. A leitura da apresentação deve fazer sentido também quando o usuário pausa a cena. |
| 3,97–5,83 s | O primeiro plano ocupa progressivamente mais altura. O cenário sobe e a próxima seção começa a aparecer somente pelo rodapé do quadro. | Fazer a transição conduzir o olhar ao primeiro controle da demonstração. Encurtar pausas que deixam um campo escuro sem assunto. |
| 7,27–8,77 s | As imagens editoriais trocam de posição na horizontal e novas legendas entram pela direita. A navegação no topo permanece estável. | Em uma história com capítulos, preservar uma referência visual constante. O mesmo painel acompanha os três momentos da operação. |

**O que explica a cor.** Boa parte da imagem é quase preta. O disco iluminado da Terra e a superfície lunar ocupam áreas separadas. O resultado depende da diferença de luminosidade tanto quanto do azul. Na adaptação, muda-se a família cromática para o âmbar do programa e conserva-se a separação entre recorte escuro, volume médio e alto brilho. [Vídeo de Selene](https://pub-1e5b4001b36b47e28e6a2fb775966a79.r2.dev/previews/selene.mp4)

### Synapse — cada seção tem um objeto e uma maneira própria de entrar

[![Prancha de Synapse. A apresentação violeta alterna com cartas em perspectiva, uma estrela em fundo escuro e uma peça metálica.](referencias/synapse.webp)](referencias/synapse.webp)

| Quadro e tempo | Composição observada | Consequência para o site |
| --- | --- | --- |
| 15 · 0,50 s | Texto largo de um lado, painel compacto do outro, ambos em uma mesma superfície violeta. | Relacionar o título do capítulo à demonstração visível ao lado. |
| 76 · 2,53 s | O fundo passa para quase branco. A carta central está de frente. As cartas laterais mostram faces estreitas e projetam sombras. | A direção de leitura emerge da orientação. O painel ativo precisa ter a face mais legível. |
| 127 e 158 · 4,23 e 5,27 s | Uma estrela pequena surge no centro escuro e aumenta. O título fica dividido entre cantos opostos. | A área luminosa pode ser pequena e ainda conduzir os olhos. Manter os verbos de ação reunidos na coluna de texto. |
| 203 · 6,77 s | A carta central passa a ser verde, com cartas adjacentes parcialmente visíveis. | Mudar o conteúdo, o estado e a hierarquia de uma mesma janela comunica progresso entre etapas. |
| 247 · 8,23 s | As cartas aparecem em várias profundidades aparentes ao redor de uma frase central. | Usar área periférica para contexto. Reservar o centro do mapa para o sistema que conecta as integrações. |
| 288 · 9,60 s | A peça tridimensional ocupa a metade direita de uma superfície violeta. Um reflexo claro e uma faixa escura revelam a torção. | Dar espessura e chanfro às pontas das setas. A mudança de luz entre face, borda e lateral deve continuar perceptível na imagem estática. |
| 364 e 443 · 12,13 e 14,77 s | Reaparecem a biblioteca de cartas e uma composição clara já vista. A captura percorre os temas nos dois sentidos. | O visitante pode subir a página. Ao rever um capítulo, a ilustração deve recuperar o estado correspondente. |

**O que explica o ritmo.** A alternância entre claro, escuro e cor saturada anuncia uma nova tarefa. Usar a ilustração como continuação do assunto anterior permite fazer cortes visuais fortes. Repetir a mesma animação de entrada em todos os cartões perderia justamente a diferença mais marcante dessa gravação. [Vídeo de Synapse](https://pub-1e5b4001b36b47e28e6a2fb775966a79.r2.dev/previews/synapse.mp4)

## O que os pixels permitem medir

Reduzimos cada quadro amostrado a 96 × 56 e quantizamos o RGB em cinco grupos com o método de corte mediano do Pillow. A porcentagem é a participação do grupo nos pixels do quadro reduzido e foi arredondada. Os resultados resumem a distribuição de superfícies e luminosidade. Compressão H.264, mistura de cores na redução e seleção da amostra afetam os valores.

| Quadro | Três grupos de maior área | Uso na composição |
| --- | --- | --- |
| Standby 192 · 6,40 s | 30% `#E6E9EB`, 21% `#594D51`, 20% `#CCCFD5` | Campo claro extenso e recorte escuro da personagem. Pequenos controles coloridos ganham visibilidade nesse campo. |
| Selene 119 · 3,97 s | 29% `#04090F`, 26% `#000001`, 18% `#4E5B67` | Duas famílias de sombra somam cerca de metade do quadro. Os meios-tons descrevem terreno e planeta sem iluminar a tela inteira. |
| Synapse 76 · 2,53 s | 37% `#F4F3F7`, 27% `#252629`, 17% `#F1F1F3` | Duas famílias muito claras criam o palco da carta escura. A separação permite ler inclusive o limite inclinado das cartas. |
| Synapse 203 · 6,77 s | 50% `#030305`, 24% `#060308`, 23% `#171E1F` | A seção seguinte recorre a grandes campos escuros. O pouco espaço de brilho parece mais intenso porque a proporção mudou. |

### Transferência à identidade do aplicativo

A paleta de partida foi conferida no `DESIGN.md` do aplicativo MonaSync. Os pares abaixo usam a luminância relativa sRGB sobre cores sólidas. A razão é calculada como (luminância mais clara + 0,05) / (luminância mais escura + 0,05). Uma imagem, um gradiente ou uma superfície translúcida exigem outra medição no ponto de menor contraste. [W3C, contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

| Par do aplicativo | Razão calculada | Decisão para o site |
| --- | ---: | --- |
| Texto `#EDEFF3` sobre fundo `#0E1315` | 16,25:1 | Ponto de partida para títulos e elementos que precisam sobreviver à troca de cenas. |
| Âmbar `#F0A13A` sobre fundo `#0E1315` | 8,79:1 | A relação invertida serve para o texto escuro do botão sobre o fundo âmbar. |
| Verde `#68C771` sobre painel `#161D20` | 8,12:1 | Associar a confirmação a uma palavra ou ícone. O verde pode desaparecer na visão monocromática. |
| Texto `#EDEFF3` sobre âmbar `#F0A13A` | 1,85:1 | Para a ação principal, usar tinta escura. Branco sobre âmbar perde legibilidade mesmo antes de introduzir fotografia. |
| Borda `#313C41` sobre painel `#161D20` | 1,51:1 | Boa separação discreta entre áreas. O foco de teclado e o estado selecionado precisam de outro indicador com mais contraste. |

As razões acima pertencem aos tokens de origem. Os valores efetivos de texto, fundo e componentes da landing page estão no [sistema visual do site](DESIGN.md). Texto normal pede pelo menos 4,5:1 no critério de contraste mínimo AA. Texto grande tem limiar próprio de 3:1. [W3C, aplicação dos limiares](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Sites de empresas e software

### Linear Download e Linear Method

Na página de distribuição, a divisão por plataforma permite identificar rapidamente o download de Windows. A navegação oferece acesso independente ao changelog. Em Method, artigos são agrupados por direção e construção, com títulos que antecipam o assunto de cada capítulo. A primeira página resolve uma tarefa rápida, enquanto a segunda permite percorrer temas em sequência. Para o MonaSync, manter o botão de Windows na abertura e permitir que a pessoa entre diretamente em recursos, integrações ou versões. [Linear Download](https://linear.app/download) · [Linear Method](https://linear.app/method)

### Stripe Payments

Na seção de checkout, a leitura passa de um benefício para uma interface que contém campos familiares de pagamento e um estado de sucesso. Um link leva à demonstração. Esse caminho inspira uma forma verificável de explicar parametrização. Mostrar a escolha de destinatário, tornar o envio reconhecível e terminar com a confirmação por terminal. O exemplo deve ser identificado como demonstração para que um operador não tome o resultado por telemetria da sua loja. [Stripe Payments](https://stripe.com/payments)

### Spline

A apresentação do editor separa material, luz e estados de interação. O exemplo de braço robótico expõe a relação entre articulações, câmera e luz direcional. Para a peça do MonaSync, a decisão equivalente é estabelecer um eixo comum para as duas setas, usar a iluminação para diferenciar borda e face e manter o observador fora da trajetória da peça. Uma rotação moderada é suficiente para ler o ciclo quando a silhueta já explica o objeto. [Spline](https://spline.design/)

### Blender e a distribuição pública do MonaSync

O Blender identifica plataforma, pacote e tamanho próximo à ação de download. No MonaSync há uma distinção operacional importante entre instalador completo, atualização incremental e agente de impressão. O botão principal precisa buscar o instalador completo correspondente à release estável do MonaSync. O histórico pode revelar detalhes adicionais depois que o visitante confirma o produto e a plataforma. [Blender Download](https://www.blender.org/download/) · [Releases oficiais do MonaSync](https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases) · [GitHub, obtenção da release mais recente](https://docs.github.com/en/rest/releases/releases#get-the-latest-release)

## Do problema da loja à composição

| Pergunta do visitante | Informação que responde | Decisão visual e evidência |
| --- | --- | --- |
| “É este o programa que liga gestão e caixas?” | Nome, propósito e plataforma no primeiro enquadramento. | Foto de contexto junto do ciclo de replicação. A escala aparente aprendida com Selene ajuda a situar o símbolo no varejo. |
| “Posso configurar todos os caixas ou só um?” | Escopo geral e escopo por terminal. | O mecanismo de foco de Standby orienta a relação entre seletor e destinatário da demonstração. |
| “Como sei até onde a alteração chegou?” | Etapa de distribuição e confirmação associada àquele terminal. | A referência espacial constante de Standby permite preservar nomes através dos três capítulos. |
| “O SincData recebe o quê?” | Vendas, itens e pagamentos. | No mapa, a legenda da rota identifica o conteúdo e a direção do envio. |
| “O que entra pelo Gestores?” | Cadastros destinados à operação dos PDVs. | Ao selecionar outra integração, muda a explicação da rota da mesma forma que muda o conteúdo da carta central em Synapse. |
| “Esse pedido de delivery vem de onde?” | Integração opcional com iFood no contexto de delivery. | Usar rótulo específico da integração selecionada. Tratar configuração do canal e recebimento de pedidos como partes do mesmo assunto. |
| “Qual arquivo instalo hoje?” | Última versão estável, plataforma e instalador correspondente. | Preservar link e metadados legíveis independentemente da posição da escultura. |

O mapa funcional do projeto diferencia replicação de cadastros, envio de vendas e acompanhamento de conectividade. No acompanhamento dos PDVs, o heartbeat determina o estado operacional. Uma venda ausente ou uma carga antiga, isoladamente, não confirma que o caixa caiu. A release 1.1.81 descreve envio de parâmetros gerais e por terminal e registra que cada PDV precisa reconhecer o parâmetro para aplicá-lo. Esses detalhes orientam a redação da demonstração e das notas. [Release 1.1.81 do MonaSync](https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases/tag/1.1.81)

## Tradução técnica das referências

| Questão de implementação | Escolha orientada pela pesquisa | Forma de conferir |
| --- | --- | --- |
| O que deve responder à rolagem? | O enquadramento e a troca entre capítulos acompanham a posição. O giro das setas pode usar tempo próprio. | Pare no meio da história, leia o painel e volte um capítulo. O resultado precisa corresponder ao assunto visível. [Chrome, animações ligadas à rolagem](https://developer.chrome.com/docs/css-ui/scroll-driven-animations) |
| Quando desenhar a cena? | Observar a interseção da ilustração para suspender o desenho fora da área visível. | Deixar a abertura pelo rodapé, verificar a interrupção das chamadas de desenho e voltar ao topo. [MDN, Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) |
| Como manter as letras nítidas? | Separar o conteúdo HTML da peça tridimensional. Um ângulo grande é aceitável no objeto e prejudica a leitura dos dados. | Pausar em cada capítulo e ler os rótulos sem inclinar a cabeça, aproximar ou arrastar a página lateralmente. [MDN, perspectiva](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/perspective) |
| Onde controlar o custo? | Concentrar a transformação na peça ou no painel em transição. Evitar dimensionar o contêiner a cada quadro. | Em uma gravação de Performance, procurar layout repetido durante animação e inspecionar as camadas que recebem pintura. [web.dev, animações de alto desempenho](https://web.dev/articles/animations-guide) |
| Como preservar a informação com movimento reduzido? | Usar composição estática para a abertura e mudanças diretas de estado na demonstração. | Acionar a preferência no navegador, fazer a seleção por teclado e chegar ao instalador. [W3C, animação disparada por interação](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) |

## Perguntas de revisão para a prévia

1. Em uma captura estática, as duas pontas das setas continuam reconhecíveis e há um caminho visual entre gestão e operação?
2. Na rolagem descendente, o painel explica decisões diferentes em configuração, distribuição e confirmação?
3. Na rolagem inversa, a composição volta a exibir o capítulo correspondente?
4. Ao escolher outro destinatário, a mudança de abrangência é legível também com a animação pausada?
5. Ao selecionar Gestores e SincData, a pessoa consegue explicar em qual sentido viajam os cadastros e as vendas?
6. No telefone, o visitante alcança a mesma informação com rolagem vertical e toque?
7. O pacote escolhido coincide com o instalador completo da release oficial apresentada?

Os quadros das três referências permanecem nesta documentação de projeto. O pacote publicado pelo Pages é composto pelos arquivos de `public/`. Os diagramas, o exemplo operacional e a escultura recebem sua própria implementação nesse diretório. [Distribuição e publicação](VERSOES-E-PAGES.md)
