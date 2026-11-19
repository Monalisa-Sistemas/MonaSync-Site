# Direção de arte e sistema visual do MonaSync

## Brief de produto

Quem chega pela busca ou pelo suporte deve reconhecer o instalador do MonaSync para Windows, entender a função do console e conseguir baixá-lo na primeira tela. Quem ainda avalia o produto pode acompanhar uma alteração de configuração da origem até a confirmação. O primeiro percurso leva um clique. O segundo ocupa a rolagem da página.

A referência funcional é o mapa de funcionalidades do MonaSync, lido junto do padrão visual do aplicativo e das notas públicas de versão. Usamos a síntese semântica da skill local `design-md` sobre esses arquivos, o HTML e as imagens deste projeto. O site é implementado diretamente para GitHub Pages.

## Composição em cinco momentos

| Momento | Pergunta do visitante | Composição e decisão editorial |
| --- | --- | --- |
| Abertura | O que este software faz e onde baixo? | Texto à esquerda. À direita, o ciclo de replicação flutua sobre uma placa de grafite. A tarja de versão leva às notas e o botão âmbar leva ao instalador. |
| Demonstração | Como aplico uma configuração por terminal? | A superfície passa a marfim. O leitor percorre configurar, distribuir e confirmar com o mesmo console em cena. A escolha de escopo persiste nas três etapas. |
| Integrações | Qual sistema envia cada dado? | O fundo volta ao carvão. A lista de sistemas seleciona uma rota. Origem, passagem pelo MonaSync e destino têm posições estáveis. |
| Rotina | Em que situações vou usar o programa? | Três fotografias de contexto apresentam venda, delivery e recuperação. O visitante pode abrir a descrição operacional de cada recurso. |
| Versões | O que vou instalar e o que mudou? | Instalador oficial e histórico ficam lado a lado. O texto das notas vem do canal público e comporta várias linhas, listas, datas e versões de tamanhos diferentes. |

O salto do fundo escuro para o claro marca a saída do conceito visual e a entrada no exemplo operacional. A mesma alternância reaparece ao sair do mapa técnico e entrar nas cenas de loja.

## Paleta por função

| Aplicação | Cor | Uso preciso |
| --- | --- | --- |
| Base do aplicativo | `#0E1315` | Origem da identidade escura. O site usa a família cromática nas superfícies operacionais. |
| Carvão do site | `#101213` | Fundo de navegação, ficha da versão e rodapé. Recebe texto claro. |
| Fundo do diagrama | `#101311` | Leve componente verde aproxima o mapa do console e separa as rotas dos reflexos quentes da abertura. |
| Âmbar da marca | `#F0A13A` | Origem das variantes de luz. O botão principal usa `#F3A948` com texto `#1C170E`. |
| Reflexo de metal | `#F2AD57` | Acento do título de abertura. No mapa a seleção usa `#F5AE58`, visível contra os outros ramos. |
| Marfim | `#F3F2EC` | Fundo de leitura dos exemplos de operação. Os títulos recebem `#222523`. |
| Texto em carvão | `#F3F1EC` | Títulos e rótulos. A hierarquia secundária usa `#AAAEAD`. |
| Estado | `#68C771` na marca | As confirmações do console combinam o verde com texto de estado, seleção e contagem. |
| Bordas | `#2D2F2E` | Divisão entre grupos escuros. No marfim, usar filetes claros e reservar a maior diferença de luminância para o texto. |

Cor informa função. Âmbar indica ação, percurso selecionado ou luz. Verde indica disponibilidade ou aplicação quando o contexto confirma o estado. Fotografias em monocromia quente deixam o botão de download reconhecível mesmo quando várias seções estão visíveis.

Para verificar legibilidade, conferir os pares de cor em [Pesquisa](PESQUISA.md). Nas áreas com fotografia, medir também os pontos claros do recorte atrás do texto. Um cálculo entre dois tokens planos não representa sozinho essa composição.

## Tipografia e medidas de leitura

| Elemento | Família | Comportamento |
| --- | --- | --- |
| Marca, títulos e corpo | Manrope local variável | O título pode fechar a entreletra. No corpo, a entreletra normal e a entrelinha de aproximadamente 1,65 separam as instruções. |
| Segunda linha editorial | Georgia itálica do sistema | Indica o movimento ou o resultado da operação. Aparece em trechos curtos como “em sincronia”. |
| Estados, datas e metadados | Space Grotesk local | Mantém os algarismos nítidos em tamanhos menores. Versões e extensões de arquivo ficam em caixa normal. |
| Título de abertura | Entre 55 e 100 px conforme o espaço | Quebra deliberada entre a operação e o resultado. O botão fica abaixo da descrição em HTML. |
| Título de seção | Aproximadamente 40 a 72 px | A quebra de linha faz parte da composição. Pode fluir em telas estreitas e com zoom. |
| Descrições | 14 a 18 px | Máximo aproximado de 60 caracteres por linha na coluna principal. Notas longas quebram dentro do próprio painel. |

Manrope e Space Grotesk são distribuídas em WOFF2 com licença OFL junto dos arquivos. Usar fontes de sistema durante o carregamento.

## Profundidade e material

1. A base da abertura é uma imagem ilustrativa de circuito e processador. A luz superior no lado direito recorta as arestas. A metade esquerda fica escura para o texto.
2. O símbolo é uma malha desenhada em WebGL. Faces largas claras, chanfros pequenos e laterais de cobre escuro permitem reconhecer a orientação da seta durante o giro.
3. A rolagem aproxima a base e muda a inclinação das setas. O texto acompanha o fluxo normal e mantém a horizontal.
4. O console usa borda de um pixel, sombra difusa e diferenças de superfície para distinguir estrutura, painel ativo e controles.
5. No mapa, os nós mantêm profundidade visual constante. O foco é a direção do fluxo selecionado.
6. Na galeria, três imagens táteis situam o uso do software. Os detalhes expansíveis ficam em HTML abaixo de cada foto.

## Regras de componente

**Download.** Nomear a plataforma. Manter uma ação primária bem visível no topo e outra junto das notas. A versão exibida e o instalador precisam se referir à mesma release verificada. O link alternativo leva ao canal estável oficial.

**Demonstração.** Identificar o cenário como demonstração. O usuário escolhe a loja toda ou um único PDV. Os nomes dos terminais permanecem idênticos entre as telas de envio e confirmação. [Especificação da demonstração](DEMONSTRACAO.md)

**Seletores de integração.** Identificar sistema e tipo de dado. Ao selecionar uma rota, alterar o caminho iluminado, as pontas direcionais e o texto que explica o percurso. [Especificação de integrações](INTEGRACOES.md)

**Fotos de operação.** A primeira linha é o nome do recurso. O texto expandido descreve uma tarefa executável no software. Os símbolos de expansão e recolhimento acompanham o atributo nativo `open`. Imagens ilustrativas não apresentam dados de clientes.

**Histórico.** Abrir a release mais recente inicialmente. Datas usam o fuso de São Paulo. O título público pode mudar a cada publicação. Reutilizar o recurso nativo de expansão para permitir navegação por teclado.

## Adaptação ao espaço

- O conteúdo principal usa até 1280 px e 88% da largura no desktop. A arte de abertura e as superfícies de seção chegam às bordas da janela.
- A posição da base e das setas é definida em relação ao mesmo palco. Em telas estreitas, usar o recorte móvel da imagem e reservar altura para as duas pontas da seta.
- No telefone o download aparece antes da ilustração. Cada ação tem área visível e pode ser alcançada sem gesto de arrastar lateralmente.
- A demonstração usa controles diretos quando falta espaço para a coluna fixa. O mapa reorganiza controles e figura. A galeria vira uma sequência vertical.
- Com zoom alto, priorizar fluxo de leitura e permitir quebra de rótulos. O documento inteiro precisa caber em 320 px CSS.

## Aceite visual

Conferir a relação espacial entre as setas e a plataforma em 390, 768 e 1440 px. Verificar a troca de superfície após a abertura e se o primeiro capítulo responde à rolagem. O palco deve evoluir durante todo o percurso de configuração. Cada rota deve se distinguir também pelo texto. No fim da página, o visitante deve conseguir obter o instalador ou seguir até a release pública.

A documentação das amostras, fontes e medições está em [Pesquisa](PESQUISA.md). Os gatilhos, trajetórias e critérios de pausa estão em [Animações](ANIMACOES.md).
