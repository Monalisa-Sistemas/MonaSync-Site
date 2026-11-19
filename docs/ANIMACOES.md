# Roteiro de movimento

## Como ler o percurso

O movimento responde a três entradas diferentes. Tempo move as setas e os pacotes na abertura. A rolagem percorre a instalação em três enquadramentos. Posição de leitura conduz a demonstração de parâmetros. Intenção explícita muda a rota de integração e abre as fichas de operação ou versão. Essa separação permite ler no próprio ritmo.

A skill local `3d-web-experience` orienta o uso de uma malha única com pôster e renderização sob demanda. A skill `scroll-experience`, incluindo o guia detalhado, orienta a fixação do console, a leitura nos dois sentidos e a alternativa móvel. Os quadros de origem estão em [Pesquisa e pranchas FFmpeg](PESQUISA.md).

## Decupagem da página

| Entrada | Objeto que muda | Referência | Resultado reconhecível |
| --- | --- | --- | --- |
| Primeiro enquadramento | Gestores, núcleo e dois PDVs em planos distintos | Objeto central iluminado em Synapse | O visitante reconhece um ciclo de atualização mesmo no pôster inicial. |
| Primeira rolagem | Posição da câmera, tampa do núcleo e circuito percorrido | Primeiro plano e fundo em Selene | A câmera acompanha a origem, o preparo da carga e sua distribuição aos terminais. |
| Configurar → distribuir | Painel do console, origens e destinatários | Cena central e quadro lateral de Standby | A seleção de um terminal muda a representação da distribuição. |
| Distribuir → confirmar | Lista de retorno e estado dos PDVs | Continuidade de enquadramento em Standby | Os mesmos terminais reaparecem na confirmação. |
| Explorar integração | Linha entre os nós e legenda de direção | Mudança de foco dentro de uma composição estável em Synapse | A rota selecionada explica que dado entra ou sai e por onde passa. |
| Chegar às rotinas | Fotografias de venda, preparo e recuperação | Passagem de plano aberto a módulos editoriais em Selene | O tema sai da arquitetura dos dados e chega ao trabalho da loja. |
| Abrir um recurso ou release | Texto expansível no fluxo | Convenção de documento operacional | O usuário controla a leitura do detalhe e consegue fechar a ficha pelo teclado. |

## Abertura — geometria e material

- A geometria usa dois corpos separados por meia volta. Cada corpo tem uma parte curva com 46 segmentos e uma ponta formada por três vértices principais.
- O raio de referência é 1,56 unidade de cena. O corpo usa meia largura de 0,29 e a expansão da ponta chega a 0,59. Essa diferença sustenta a leitura do sentido mesmo em miniatura.
- O perfil percorre sete níveis de chanfro, entre −0,18 e +0,168 no eixo de espessura. O centro da superfície tem uma pequena torção senoidal para que o reflexo atravesse a face durante o giro.
- O núcleo usa substrato de grafite, aletas, contatos metálicos e tampa chanfrada. O Gestores ocupa a esquerda da instalação. O PDV 01 aparece atrás do núcleo à direita e o PDV 02 fica mais próximo do visitante. Cada terminal tem monitor, suporte, base e tela próprios.
- Os circuitos âmbar são polilinhas no plano da placa. O pacote percorre a distância acumulada em cada segmento. A ida dos cadastros e a volta da venda compartilham a mesma porta do PDV 02.
- A geometria é carregada uma vez em um único buffer. Uma passagem calcula a profundidade a partir da luz em uma textura de 768 × 768 e a seguinte desenha a vista da câmera. A sombra depende da posição da peça. O shader distingue grafite, cobre, tela, condutor e seta polida.
- Os nomes Gestores, MonaSync, PDV 01 e PDV 02 ficam em HTML. O nome na tampa usa Manrope de 15 a 23 px e acompanha a elevação da peça. A posição da inscrição é arredondada para um pixel CSS inteiro, com a fonte sempre paralela à tela. A mesma projeção usada para desenhar cada modelo calcula o ponto onde sua etiqueta aparece. O controle de pausa e a descrição de cada operação ficam fora do canvas.

## Abertura — câmera e rolagem

Em desktop acima de 900 px e altura acima de 650 px, a abertura fica fixa durante um trecho extra de rolagem de 42 vh, limitado a 250–480 px. O progresso é a distância percorrida dentro desse trecho, limitada a 0–1. Ao voltar, os enquadramentos retornam pela mesma trajetória. No telefone o download vem antes da instalação, com controles abaixo dela.

| Entrada | Comportamento |
| --- | --- |
| Primeiro terço | O Gestores envia cadastros pela ligação à entrada do núcleo. A legenda identifica a origem. |
| Terço intermediário | O núcleo prepara a distribuição. A tampa se separa durante o movimento e a faixa iluminada alcança as saídas. |
| Terço final | As duas ligações aos caixas conduzem os pacotes. A descrição identifica a carga ou a replicação incremental. |
| Próxima etapa | O controle vai para 0,48 e depois 0,96 do percurso. Voltar à origem retorna a zero. A próxima rolagem manual retoma o controle. |
| Mudar para Venda | O enquadramento aponta para o PDV 02. O marcador percorre a ligação do terminal em direção ao MonaSync. Repetir venda reinicia o relógio. |

A câmera varia o azimute de 0,39 a 0,81 rad e a distância nominal de 8,25 a 7,30 unidades. A distância cresce em proporções estreitas para preservar os modelos no quadro. O mouse pode acrescentar até 0,045 rad. As setas giram 0,20 rad/s, com até 0,88 rad adicionais ao percorrer as etapas. A sombra acompanha a elevação da tampa e o giro do símbolo.

O desenho tem teto de 30 quadros por segundo e limita a densidade a 1,5 pixel físico por pixel CSS, ou 1,25 em canvas com menos de 500 px. Um intervalo de quadro acrescenta no máximo 80 ms ao relógio ilustrativo. O loop para quando a instalação sai da janela, a aba fica oculta ou o visitante pausa.

## Primeiro quadro, imagem de reserva e acesso por arquivo

Antes do primeiro desenho, o navegador mostra o WebP local da instalação, com os quatro nomes em HTML alinhados por coordenadas proporcionais ao enquadramento. Até 700 px usa o enquadramento móvel. Depois do primeiro quadro válido o canvas assume o lugar do pôster. Movimento reduzido, perda de contexto e falta de WebGL conservam a representação estática. Os três scripts clássicos diferidos carregam geometria, sequência da venda e renderizador nessa ordem. Assim a abertura também funciona ao abrir `public/index.html` pelo Explorador do Windows.

## Demonstração — continuidade do exemplo

O título de cada capítulo permanece em HTML. Em largura suficiente, o palco ao lado do texto permanece visível enquanto o visitante passa entre capítulos. O aplicativo demonstrado conserva o mesmo cabeçalho e o mesmo enquadramento durante toda a sequência.

1. Escolher todos os caixas ou apenas PDV 02. Registrar a escolha no controle nativo. O estado inicial descreve uma loja de três caixas.
2. Ao atingir a distribuição, animar o envio para os destinatários selecionados. Os terminais fora do escopo precisam manter nome e estado distinguíveis.
3. Ao atingir a confirmação, tornar visível o retorno dos mesmos destinatários. O exemplo pressupõe caixas compatíveis com o parâmetro mostrado.
4. Voltar à primeira etapa e trocar o alcance. Ao percorrer a história novamente, os totais, o trajeto e o histórico acompanham a nova seleção.

Os limiares de capítulo, nomes dos estados, transições internas e comportamento sem JavaScript estão na [especificação da demonstração](DEMONSTRACAO.md).

## Mapa — direção antes do efeito

O desenho reserva posições para Gestores, MonaSync, PDV, SincData e iFood. A animação tem início e fim. Cada seleção pode ser compreendida após o término do movimento. O número de trechos varia conforme a rota e a ordem de ativação acompanha a direção publicada.

Os cinco seletores também funcionam por teclado. Ao sair da seção, o desenho fica em repouso. Ao retornar, o sistema escolhido continua selecionado. Os percursos, coordenadas, cores e durações estão na [especificação do mapa](INTEGRACOES.md).

## Rotinas em planos independentes

A troca de rotina apresenta o texto frontal desde o primeiro quadro. A fotografia entra com escala de 1,07 e deslocamento de 2% em 760 ms. Somente o contorno decorativo recebe a projeção em perspectiva de 850 px durante 620 ms. Ambos desaceleram com a curva cúbica (0,18; 0,70; 0,24; 1). A janela e a placa de detalhe não recebem transformação, filtro, desfoque ou transição de opacidade.

| Rotina | Movimento da fotografia | Movimento do contorno |
| --- | --- | --- |
| Vendas | Aproxima a partir da esquerda. | Avança de −60 px no eixo Z, com rotação Y inicial de −13°. |
| Delivery | Aproxima a partir da direita. | Parte de um deslocamento horizontal de 7% e de +12° no eixo Y. |
| Backup | Aproxima de baixo para cima. | Parte de 8% no eixo vertical e de 13° no eixo X. |

Uma mudança rápida cancela os movimentos anteriores e apresenta apenas a rotina selecionada. Essas entradas só executam se o cenário estiver visível, a aba ativa e o movimento permitido. Em modo reduzido, os três planos já aparecem no enquadramento final. A seleção continua funcional sem JavaScript nos navegadores com o seletor CSS `:has()`. Nos demais, as três composições aparecem em sequência.

Os três WebP de referência derivam dos testes visuais de 900 × 600 px do aplicativo, no tema escuro. Sua largura varia de 831 a 872 px. O recorte de backup se limita à configuração, à retenção e ao agendamento. A janela e o destaque do palco usam texto HTML. As fotografias monocromáticas fornecem a informação visual de profundidade em repouso. O diálogo abre e fecha diretamente para permitir a inspeção imediata dos campos.

## Pausa, falha e custo de renderização

| Situação | Resultado esperado |
| --- | --- |
| Movimento reduzido ativado antes de abrir | Pôster, fotos e dados aparecem em posição de leitura. Demonstração e mapa aceitam interação sem deslocamento animado. |
| Pausa manual no hero | Giro, resposta à rolagem e aproximação do fundo congelam. Reproduzir restabelece os três no ponto de leitura atual. |
| Canvas fora da janela ou aba em segundo plano | Interromper o ciclo de desenho. As consultas de versão continuam independentes da cena. |
| JavaScript desligado | O pôster permanece, as etapas podem ser lidas, o mapa conserva a explicação, as fichas expandem e o link de download aponta para o instalador de referência. |
| WebGL indisponível | A imagem estática mostra Gestores, MonaSync e os dois PDVs. Nenhum recurso comercial depende do shader. |
| Scroll rápido do topo ao rodapé | Liberar o palco e mostrar as notas imediatamente. Links e navegação do navegador continuam operando. |
| Retorno via teclado ou navegação anterior | O foco continua no elemento escolhido. A mudança de capítulo pela rolagem não deve redirecionar o foco. |

## Revisão para aprovação

Usar uma sessão com animação e outra com movimento reduzido. Na primeira, filmar o topo, a passagem do console entre capítulos, a troca de uma rota e a entrada das fotografias. Verificar que pelo menos as etapas de distribuição e confirmação mudam pelo deslocamento do documento. Na segunda sessão, repetir a escolha de escopo e a abertura das notas. Comparar destino do instalador e conteúdo lido nas duas sessões.

As capturas de tela verificam enquadramento. A gravação com rolagem verifica continuidade. As asserções de estado verificam que o movimento acompanha o dado correto. Os resultados desta revisão ficam em [Validação](VALIDACAO.md).

## Venda ilustrativa na abertura

O exemplo do PDV 02 tem duração nominal de 19 s e começa ao selecionar Venda ou ao seguir o link na ficha de vendas. O comando **Repetir venda** permite rever o percurso. A venda #1042 e os valores são fictícios. O tempo coreografado serve à leitura da ilustração e não representa uma medição de latência do aplicativo.

| Tempo acumulado | PDV 02 | Caminho | MonaSync |
| --- | --- | --- | --- |
| 0–4 s | Primeiro item, café, R$ 9,90 | Trilha em repouso | Aguardando venda |
| 4–9 s | Segundo item, total R$ 24,90 | Trilha em repouso | Aguardando venda |
| 9–13 s | Venda #1042 concluída | Cupom preparado na origem | Aguardando venda |
| 13–19 s | Enviando cupom | Um recibo percorre a curva em 6 s. A luz termina na porta de entrada. | Recebendo |
| A partir de 19 s | Venda concluída | Linha completa em repouso | Venda recebida, com confirmação textual |

O cupom percorre o ramal tridimensional do PDV 02 no sentido inverso. A mesma lista de vértices define o cobre da placa e a posição do pacote. Durante o envio, o progresso na trilha vai de um a zero em 6 s. A legenda informa em texto a transferência e o recebimento.

Pausar a abertura congela o relógio da venda e o giro da escultura. Ocultar a aba ou afastar a cena interrompe o relógio. Ao retornar, ele continua do ponto anterior. Em movimento reduzido, o exemplo aparece recebido, com valores e descrição textual. No detalhe de Vendas e conciliação, o link para o envio do PDV retorna à abertura e reinicia o exemplo.
