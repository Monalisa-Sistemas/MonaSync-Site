# Integrações e direção dos dados

## O que o visitante deve conseguir ler

Ao escolher Gestores, uma única linha visual liga o cadastro de origem ao computador que concentra a operação e, em seguida, aos caixas. Ao escolher Monalisa PDV, o sentido no ramo superior direito se inverte e a legenda passa a tratar dos lotes de vendas. Essa inversão mostra por que duas operações que passam pelo mesmo equipamento precisam de percursos diferentes no diagrama.

O mapa representa capacidades do software. Sua fonte de dados é a documentação do produto. Cor, presença de um nó e animação de pulso indicam a seleção do visitante. Não há conexão com a loja do visitante, contagem simulada, medição de latência ou teste de disponibilidade.

### Operação representada por escolha

| Controle | Conteúdo transportado | Origem | Passagem | Destino do trecho apresentado |
| --- | --- | --- | --- | --- |
| Gestores | Produtos, preços e regras fiscais | Gestores | MonaSync | PDV que recebe carga ou replicação |
| Monalisa PDV | Lotes de vendas do caixa | PDV | — | MonaSync, onde o operador consulta os documentos |
| SincData | Vendas, itens e pagamentos | MonaSync | — | SincData |
| iFood | Pedidos do canal de delivery habilitado | iFood | MonaSync | PDV, onde acontece o aceite operacional |

A escolha **Monalisa PDV** isola o recebimento local. A escolha **SincData** isola o envio ao integrador. Separar esses momentos permite explicar a consulta e o reenvio de pendências mesmo quando os dois trechos fazem parte da mesma operação de venda. [Documentação de sincronização](https://github.com/Monalisa-Sistemas/MonaSync/blob/main/backend/DOCUMENTACAO_SINCRONIZACAO.md)

O fluxo de **iFood** cobre a chegada de um pedido. O MonaSync recebe e persiste o evento, e o PDV conduz o aceite e o avanço das etapas. O produto também transmite ações ao canal. Uma futura explicação sobre despacho deve ter sentido e legenda próprios. [Contrato operacional de pedidos iFood](https://github.com/Monalisa-Sistemas/MonaSync/blob/main/docs/operacional/IFOOD_ORDER_V1.md)

## Composição da placa

A grade de desenho mede 640 × 350 unidades. O mapa mantém sua proporção quando o contêiner muda de largura. Uma legenda fora da superfície vetorial usa texto HTML e acompanha o zoom do navegador.

| Elemento | Coordenada ou medida | Decisão de leitura |
| --- | --- | --- |
| Gestores | Centro da face em (112, 70) | Começo do fluxo padrão, próximo do início da leitura ocidental |
| Monalisa PDV | Centro em (528, 70) | Ponto em comum para carga de cadastros, recebimento de vendas e operação dos pedidos |
| SincData | Centro em (528, 278) | Destino dos dados financeiros representado em ramo próprio |
| iFood | Centro em (112, 278) | Origem de pedidos pelo canal opcional |
| MonaSync | Centro do substrato em (320, 174), identificação em y = 265 | Os quatro eixos de percurso coincidem com o centro da base fixa |
| Superfície central | Tampa entre x = 252 e x = 388, centro em (320, 160) | O emblema é filho da tampa e permanece centralizado durante a entrada |
| Malha de fundo | Repetição em 28 unidades | Pequenas cruzes dão referência espacial sem interferir nos nomes |

As trilhas secundárias terminam antes das peças e permanecem em baixo contraste. Cada trajeto funcional liga o ponto médio da aresta do terminal ao ponto médio da aresta correspondente na base do MonaSync. Os dois centros e as duas portas pertencem à mesma reta. Um chevron de 13 × 10 unidades é desenhado no interior do trecho, a aproximadamente 65% do percurso. O contorno escuro permite reconhecê-lo mesmo quando o pulso claro passa por ele.

| Ramo | Porta no terminal | Porta na base | Inclinação do eixo no plano do desenho |
| --- | --- | --- | --- |
| Gestores | (132, 80) | (262, 145) | +1/2 |
| Monalisa PDV | (508, 80) | (378, 145) | −1/2 |
| SincData | (508, 268) | (378, 203) | +1/2 |
| iFood | (132, 268) | (262, 203) | −1/2 |

Os quatro terminais reutilizam a mesma face de 80 × 40 unidades, com origem local no centro. A transformação isométrica leva o eixo horizontal do ícone ao vetor (1, 0,5) e o vertical a (−1, 0,5). Antes da projeção, o desenho de cada pictograma é transladado pelo próprio centro geométrico. Isso compensa, por exemplo, a altura assimétrica da cloche de delivery. O PDV usa uma miniatura WebP de 96 px do ícone configurado como fonte do launcher, exibido também ao lado do seletor Monalisa PDV. [Fonte do ícone do aplicativo](https://github.com/Monalisa-Sistemas/MonalisaPdv/blob/main/assets/icon/icon.png) · [Configuração do launcher](https://github.com/Monalisa-Sistemas/MonalisaPdv/blob/main/pubspec.yaml)

### Cor e material

| Papel | Valor | Aplicação |
| --- | --- | --- |
| Fundo do capítulo | `#101311` | Contorna a placa e separa o mapa da demonstração anterior |
| Corpo da placa | `#222820` até `#151917` | Gradiente de 155 graus, com luz difusa sobre o núcleo |
| Terminal inativo | Face `#394034`, contorno `#727764` | Conserva a legibilidade dos quatro sistemas em todas as seleções |
| Terminal escolhido | Face `#584729`, contorno `#F4BB72` | Repete o destaque presente no seletor nativo |
| Trilha selecionada | `#F2AE56`, espessura 1,9 | Mantém o sentido visível após a passagem do pulso |
| Pulso de transferência | `#FFF3D9`, espessura 3 | Ponta luminosa curta que percorre o trajeto uma vez |
| Título de percurso | `#F2BB75` | Texto HTML identifica a sequência de sistemas, inclusive para quem distingue pouco as cores |
| Texto explicativo | `#C7CBBF` | No máximo 63 caracteres tipográficos de largura por linha |

## Comportamento e tempo

1. A página inicia com Gestores selecionado. O HTML já traz as quatro explicações e as trilhas estão desenhadas.
2. Quando pelo menos 16% da seção intersectam a janela, o primeiro percurso ganha um pulso. Esse disparo de entrada é único na visita.
3. Nos percursos de cadastro, integração de vendas e delivery, cada trecho dura 760 ms. Em percursos com passagem pelo núcleo, o segundo começa após 560 ms. Na seleção Monalisa PDV, a venda percorre o ramo do caixa até o MonaSync em 460 ms. A porta de recepção ganha um realce de 180 ms iniciado no instante 430 ms.
4. O trecho revela o pulso nos primeiros 15% da duração, mantém a luz até 80% e volta à opacidade zero. A rota âmbar fica desenhada.
5. Uma nova seleção cancela o pulso anterior e começa o percurso selecionado no próximo quadro. Clicar novamente no mesmo radio reproduz o envio. Eventos de clique e mudança do mesmo gesto são reunidos em um único disparo.
6. A saída da área visível, o ocultamento da aba e a ativação de movimento reduzido cancelam os pulsos.
7. Uma nova seleção com movimento reduzido troca simultaneamente controle, legenda, trilha e origem, sem reprodução temporal.
8. Sem suporte à animação de elementos vetoriais, as trilhas e suas pontas continuam a explicar a direção.

A implementação usa `pathLength="100"` nos trajetos. O comprimento normalizado iguala a duração de leitura dos ramos longos e curtos. Os identificadores `inGestores`, `outPdv`, `inPdv`, `outSincdata` e `inIfood` designam a direção em relação ao MonaSync. As animações são criadas por interação, sem relógio periódico. [Implementação do movimento](../public/mapa.js)

## Layout e acesso

- No desktop a coluna de controles recebe 0,73 fração para cada 1,3 fração da placa. O espaço entre elas acompanha a janela, entre 35 e 88 px.
- Até 960 px o mapa conserva duas colunas quando há espaço. Até 760 px o painel passa para baixo e as quatro escolhas formam uma grade de duas colunas.
- Em telas estreitas o complemento curto de cada seletor sai da linha. Nomes de sistemas continuam visíveis e a legenda de percurso oferece a descrição completa.
- Os controles têm no mínimo 50 px de altura no desktop e 45 px no celular. A borda de foco externa tem 2 px e não depende da cor da seleção.
- Radios nativos compartilham um nome e uma legenda de grupo. Tab chega ao grupo, as setas do teclado alternam a escolha e Tab segue para a próxima área interativa da página.
- A placa gráfica é ilustrativa para leitores de tela. Os nomes, o percurso e a descrição ficam em HTML, e a legenda selecionada integra uma região `aria-live="polite"`.
- O CSS seleciona a rota pelo estado nativo do radio. Sem JavaScript, a seleção e a leitura continuam disponíveis em navegadores com `:has()`. Sem esse seletor, os quatro textos permanecem no documento visível.
- Não há fonte remota, imagem de terceiros, solicitação ao GitHub nem pacote JavaScript específico para o diagrama. [Estilos da placa e dos controles](../public/mapa.css)

## Casos de aceite

| Ação | Resultado observável |
| --- | --- |
| Entrar pelo topo da seção | O caminho dourado vai do Gestores ao MonaSync e continua em direção ao PDV. Dois trechos ativos. |
| Escolher Monalisa PDV após Gestores | O ramo do caixa passa a apontar para o centro. O texto trata dos lotes e documentos da venda. Um trecho ativo. |
| Escolher SincData | A ponta da seta fica junto ao destino inferior direito. A legenda cita itens e pagamentos. Um trecho ativo. |
| Escolher iFood | A luz parte do canto inferior esquerdo e chega ao PDV via MonaSync. A descrição atribui o aceite ao PDV. Dois trechos ativos. |
| Alternar rapidamente os controles | A legenda acompanha a última seleção. Os pulsos anteriores se encerram. |
| Navegar com setas do teclado | A escolha atual recebe foco visível e a legenda correspondente aparece. |
| Desativar JavaScript | Os quatro radios continuam selecionáveis e suas descrições continuam consultáveis. |
| Preferir movimento reduzido | O destaque muda em clique ou teclado, e a seção mantém zero animações ativas. |
| Abrir a 320 px | A página não ganha rolagem horizontal. Os nomes dos quatro sistemas permanecem disponíveis nos controles. |

A verificação isolada deste componente passou em Chromium com larguras de 320, 375, 390, 700, 768, 960 e 1280 px. O ensaio também conferiu as quatro escolhas, o número de trechos ativos, o teclado e a preferência de movimento com e sem JavaScript. Uma captura adicional em 1440 px serviu para revisar os rótulos e a hierarquia da placa. A revisão integrada deve conferir a passagem da demonstração para o mapa e do mapa para as versões.

## Montagem progressiva do núcleo

Na entrada do gráfico, a camada intermediária parte de −3 unidades de deslocamento vertical. A tampa e seu símbolo formam um conjunto rígido e partem de −8 unidades. Entre 6% e 90% da entrada do quadro, a rolagem aproxima essas camadas das coordenadas finais. O substrato, as oito portas, as terminações de trilha e os terminais externos mantêm as coordenadas originais durante todo o movimento. Ao voltar, a montagem acompanha o percurso inverso. Com movimento reduzido ou sem suporte a linhas de tempo de visibilidade, a placa já aparece montada.

### Conferência de alinhamento no navegador

1. Obter a caixa de cada pictograma com `getBBox()`. Projetar seu centro e o da face pelo respectivo `getScreenCTM()`, retornando ambos ao sistema do SVG. Em Chromium, o maior desvio entre os quatro pares ficou abaixo de 0,000001 unidade.
2. Consultar o início e o fim dos cinco caminhos com `getPointAtLength()`. Comparar com as oito portas da tabela, incluindo o percurso inverso do PDV. As coordenadas coincidiram em todos os casos.
3. Projetar os dois contatos de cada ramo e o centro do terminal nas larguras de 320, 390, 768 e 1440 px. Em todos os tamanhos a distância perpendicular do contato ao eixo do ramo ficou abaixo da tolerância de 0,02 px.
4. Selecionar Monalisa PDV, conferir a duração do pulso de 460 ms e inspecionar o quadro de 240 ms. Clicar no mesmo controle para confirmar o reinício. Selecionar outra rota com movimento reduzido e verificar o encerramento dos pulsos.
