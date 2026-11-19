# Roteiro de movimento

## Como ler o percurso

O movimento responde a três entradas diferentes. Tempo move a escultura da abertura. Posição de leitura conduz a demonstração de parâmetros. Intenção explícita muda a rota de integração e abre as fichas de operação ou versão. Essa separação permite ler no próprio ritmo.

A skill local `3d-web-experience` orienta o uso de uma malha única com pôster e renderização sob demanda. A skill `scroll-experience`, incluindo o guia detalhado, orienta a fixação do console, a leitura nos dois sentidos e a alternativa móvel. Os quadros de origem estão em [Pesquisa e pranchas FFmpeg](PESQUISA.md).

## Decupagem da página

| Entrada | Objeto que muda | Referência | Resultado reconhecível |
| --- | --- | --- | --- |
| Primeiro enquadramento | Setas metálicas sobre um suporte escuro | Objeto central iluminado em Synapse | O visitante reconhece um ciclo de atualização mesmo no pôster inicial. |
| Primeira rolagem | Distância aparente entre setas e plataforma | Primeiro plano e fundo em Selene | A câmera parece se aproximar do circuito enquanto o leitor deixa a abertura. |
| Configurar → distribuir | Painel do console, origens e destinatários | Cena central e quadro lateral de Standby | A seleção de um terminal muda a representação da distribuição. |
| Distribuir → confirmar | Lista de retorno e estado dos PDVs | Continuidade de enquadramento em Standby | Os mesmos terminais reaparecem na confirmação. |
| Explorar integração | Linha entre os nós e legenda de direção | Mudança de foco dentro de uma composição estável em Synapse | A rota selecionada explica que dado entra ou sai e por onde passa. |
| Chegar às rotinas | Fotografias de venda, preparo e recuperação | Passagem de plano aberto a módulos editoriais em Selene | O tema sai da arquitetura dos dados e chega ao trabalho da loja. |
| Abrir um recurso ou release | Texto expansível no fluxo | Convenção de documento operacional | O usuário controla a leitura do detalhe e consegue fechar a ficha pelo teclado. |

## Abertura — geometria e material

- A geometria usa dois corpos separados por meia volta. Cada corpo tem uma parte curva com 46 segmentos e uma ponta formada por três vértices principais.
- O raio de referência é 1,56 unidade de cena. O corpo usa meia largura de 0,29 e a expansão da ponta chega a 0,59. Essa diferença sustenta a leitura do sentido mesmo em miniatura.
- O perfil percorre sete níveis de chanfro, entre −0,18 e +0,168 no eixo de espessura. O centro da superfície tem uma pequena torção senoidal para que o reflexo atravesse a face durante o giro.
- A câmera projeta a malha em perspectiva a partir de uma distância de referência de 7,8. A plataforma é pré-renderizada e serve de referência de escala e orientação.
- Uma reflexão larga cria luz âmbar nas faces. Uma faixa mais estreita desenha o chanfro. As laterais mantêm cobre escuro para conservar a espessura nos momentos em que a face aponta para a câmera.
- Ao pausar com as duas setas de perfil, o visitante ainda precisa reconhecer a abertura entre a cauda e a ponta seguinte. O botão de pausa fica fora do canvas.

## Abertura — tempo e rolagem

Definir `p` como o deslocamento da borda superior da abertura para cima da janela dividido pela altura da abertura, limitado a 0–1. Na entrada e ao voltar ao topo, p vale zero. A rolagem reversa percorre as mesmas posições. O giro livre depende do tempo efetivamente desenhado.

| Parâmetro | Valor de projeto | Consequência visual |
| --- | --- | --- |
| Giro livre | 0,29 rad/s, cerca de 21,7 s por volta | Movimento lento o suficiente para ler a descrição e localizar as duas pontas. |
| Giro por rolagem | Até 1,05 rad adicionais | A leitura para baixo faz o símbolo avançar no ciclo. |
| Inclinação por rolagem | Até 0,48 rad além da inclinação inicial | O plano das setas se aproxima da inclinação da base. |
| Profundidade do fundo | Escala de 1 até 1,055 no desktop | A plataforma ganha presença, mantendo o centro de escala junto do chip. |
| Ponteiro | Até ±0,125 rad suavizados | Resposta curta ao passar o mouse. O toque continua reservado à navegação. |
| Desenho | Teto de 30 quadros/s, DPR até 1,5 | O desenho se concentra na área do símbolo. Trata-se de limite de trabalho, não de garantia de FPS. |
| Retomada | Intervalo de tempo limitado a 80 ms | Após mudar de aba a escultura retoma o giro sem salto proporcional ao tempo de ausência. |

O recorte de telefone enquadra a plataforma e reserva uma faixa própria abaixo do botão. A imagem estática e o canvas dividem a mesma caixa. O primeiro quadro renderizado substitui o pôster. Se o contexto gráfico for perdido, o pôster reaparece.

## Demonstração — continuidade do exemplo

O título de cada capítulo permanece em HTML. Em largura suficiente, o palco ao lado do texto permanece visível enquanto o visitante passa entre capítulos. O aplicativo demonstrado conserva o mesmo cabeçalho e o mesmo enquadramento durante toda a sequência.

1. Escolher todos os caixas ou apenas PDV 02. Registrar a escolha no controle nativo. O estado inicial descreve uma loja de três caixas.
2. Ao atingir a distribuição, animar o envio para os destinatários selecionados. Os terminais fora do escopo precisam manter nome e estado distinguíveis.
3. Ao atingir a confirmação, tornar visível o retorno dos mesmos destinatários. O exemplo pressupõe caixas compatíveis com o parâmetro mostrado.
4. Voltar à primeira etapa e trocar o alcance. Ao percorrer a história novamente, os totais, o trajeto e o histórico acompanham a nova seleção.

Os limiares de capítulo, nomes dos estados, transições internas e comportamento sem JavaScript estão na [especificação da demonstração](DEMONSTRACAO.md).

## Mapa — direção antes do efeito

O desenho reserva posições para Gestores, MonaSync, PDV, SincData e iFood. A animação tem início e fim. Cada seleção pode ser compreendida após o término do movimento. O número de trechos varia conforme a rota e a ordem de ativação acompanha a direção publicada.

Os quatro seletores também funcionam por teclado. Ao sair da seção, o desenho fica em repouso. Ao retornar, o sistema escolhido continua selecionado. Os percursos, coordenadas, cores e durações estão na [especificação do mapa](INTEGRACOES.md).

## Fotografias e versões

Na entrada de cada fotografia, a imagem reduz a escala de 1,09 para 1 e o quadro sobe 18 px até a posição final. Usar transição de 720 ms com desaceleração e defasar as três entradas em até 140 ms. A cena roda uma vez por carregamento. O texto e os controles estão disponíveis antes, durante e depois da entrada.

Ao abrir o detalhe de venda, delivery ou recuperação, o resumo nativo conserva foco e anuncia se o conteúdo está expandido. O histórico de versões segue a mesma convenção. Evitar animar a altura das notas, pois a release pode conter um número imprevisível de parágrafos.

## Pausa, falha e custo de renderização

| Situação | Resultado esperado |
| --- | --- |
| Movimento reduzido ativado antes de abrir | Pôster, fotos e dados aparecem em posição de leitura. Demonstração e mapa aceitam interação sem deslocamento animado. |
| Pausa manual no hero | Giro, resposta à rolagem e aproximação do fundo congelam. Reproduzir restabelece os três no ponto de leitura atual. |
| Canvas fora da janela ou aba em segundo plano | Interromper o ciclo de desenho. As consultas de versão continuam independentes da cena. |
| JavaScript desligado | O pôster permanece, as etapas podem ser lidas, o mapa conserva a explicação, as fichas expandem e o link de download abre o canal oficial. |
| WebGL indisponível | A imagem estática mantém o significado das setas. Nenhum recurso comercial depende do shader. |
| Scroll rápido do topo ao rodapé | Liberar o palco e mostrar as notas imediatamente. Links e navegação do navegador continuam operando. |
| Retorno via teclado ou navegação anterior | O foco continua no elemento escolhido. A mudança de capítulo pela rolagem não deve redirecionar o foco. |

## Revisão para aprovação

Usar uma sessão com animação e outra com movimento reduzido. Na primeira, filmar o topo, a passagem do console entre capítulos, a troca de uma rota e a entrada das fotografias. Verificar que pelo menos as etapas de distribuição e confirmação mudam pelo deslocamento do documento. Na segunda sessão, repetir a escolha de escopo e a abertura das notas. Comparar destino do instalador e conteúdo lido nas duas sessões.

As capturas de tela verificam enquadramento. A gravação com rolagem verifica continuidade. As asserções de estado verificam que o movimento acompanha o dado correto. Os resultados desta revisão ficam em [Validação](VALIDACAO.md).

## Contato com a plataforma

No desktop, a primeira rolagem acrescenta até 100 px de descida às setas conforme p se aproxima de 1. A reflexão difusa sobre o chip cresce até escala 1,6 e sua opacidade passa de 0,35 a 0,75. O evento de rolagem marca a posição como desatualizada. No próximo desenho a cena lê o novo enquadramento uma única vez e atualiza a inclinação, a aproximação e a luz. A luz e a plataforma congelam junto com o símbolo na pausa manual.

## Venda ilustrativa na abertura

O exemplo do PDV 02 tem duração nominal de 2,24 s e ocorre uma vez ao entrar em cena. O comando **Repetir venda** permite rever o percurso. A venda #1042 e os valores são fictícios. O tempo coreografado serve à leitura da ilustração e não representa uma medição de latência do aplicativo.

| Tempo acumulado | PDV 02 | Caminho | MonaSync |
| --- | --- | --- | --- |
| 0 ms | Primeiro item, café, R$ 9,90 | Trilha em repouso | Aguardando venda |
| 540 ms | Segundo item, sanduíche, total R$ 24,90 | Trilha em repouso | Aguardando venda |
| 1120 ms | Venda #1042 concluída | Cupom preparado na origem | Aguardando venda |
| 1440–2240 ms | Enviando cupom | Um recibo percorre a curva em 800 ms. A luz termina na porta de entrada. | Recebendo |
| A partir de 2240 ms | Venda concluída | Linha completa em repouso | Venda recebida, com confirmação textual |

A curva parte do ponto médio da borda direita do PDV e termina no ponto médio da borda esquerda do MonaSync. As medidas vêm dos dois elementos depois da composição da página. Um observador de tamanho recalcula extremidades e tangentes ao trocar de largura. O desenho do recibo usa a posição sobre essa mesma curva para que a animação e o fio compartilhem os pontos de início e de chegada.

Pausar a abertura congela o relógio da venda e o giro da escultura. Ocultar a aba ou afastar a cena interrompe o relógio. Ao retornar, ele continua do ponto anterior. Em movimento reduzido, o exemplo aparece recebido, com valores e descrição textual. No detalhe de Vendas e conciliação, o link para o envio do PDV retorna à abertura e reinicia o exemplo.
