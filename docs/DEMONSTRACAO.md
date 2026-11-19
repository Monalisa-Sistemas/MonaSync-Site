# Demonstração de parametrização

## Tarefa do visitante

Escolher onde aplicar a visualização compacta de uma venda e verificar quais caixas confirmaram a configuração. A escolha feita na primeira cena acompanha o visitante até a terceira. O texto permanente “Demonstração” identifica os dados ilustrativos dentro do quadro do console.

O exemplo retrata três PDVs compatíveis de uma mesma loja, sem exceções individuais preexistentes. Os identificadores PDV 01, PDV 02 e PDV 03 são fictícios. A opção **Todos** representa o padrão da loja para esses três caixas. **PDV 02** representa a personalização de um único terminal. Em produção, o suporte do PDV ao parâmetro condiciona sua aplicação.

## Origem e fidelidade funcional

| Informação exibida | Base no produto | Consequência para a cena |
| --- | --- | --- |
| Visualização da venda | `PdvParameterCatalog.cs` registra a chave `pdv.modoVisualizacaoVenda`, o padrão `v2` com rótulo “Lista” e a opção `listaCompacta` com rótulo “Lista compacta”. | O painel identifica o valor anterior e o escolhido em português. |
| Padrão ou personalização por caixa | O catálogo permite esse parâmetro no padrão da loja. A interface separa edição geral e edição do terminal. | A primeira cena guarda uma das duas escolhas. |
| Compatibilidade | A release 1.1.81 descreve distribuição e confirmação e condiciona aplicação ao suporte do terminal. | O texto da segunda etapa explicita a compatibilidade dos destinatários. |
| Histórico | `PdvParameterHistory` diferencia “Padrão da loja” e “Parâmetros do terminal”. | O fechamento identifica o escopo e apresenta confirmações dos caixas que participam da simulação. |
| Estado de conectividade | O produto calcula a conectividade pelo heartbeat. | A confirmação na última cena diz respeito ao parâmetro aplicado. O texto evita usar “online” como sinônimo de confirmação. |

Fontes de manutenção no checkout do produto: `backend/Features/Configuration/PdvParameters/PdvParameterCatalog.cs`, `frontend/lib/features/settings/pdv_parameters/presentation/pdv_parameter_terminals.dart` e `frontend/lib/features/settings/pdv_parameters/presentation/pdv_parameter_history.dart`. [Release pública 1.1.81](https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases/tag/1.1.81)

## Enquadramento e materiais

A seção abre em marfim quente (#f4f1e9). O título apresenta a origem do processo em Manrope e o destino em Georgia itálica. Essa mudança de desenho marca a passagem de configuração para confirmação antes de haver movimento.

A coluna editorial dá o nome da tarefa, uma explicação e o avanço dentro das três etapas. A coluna de demonstração conserva a barra do aplicativo e a posição dos controles nas três telas. A moldura externa usa cinza quente, uma sombra larga e uma linha interna fina, como a borda de um monitor. O console tem superfície carvão (#171b1b), texto claro (#f2f1e9), ação âmbar (#ffc070) e confirmação verde (#98d6a1).

A moldura externa contém duas superfícies independentes. O formulário à esquerda muda de conteúdo. A bancada de terminais à direita mantém os mesmos objetos e as mesmas conexões ao longo das três etapas. O visitante consegue acompanhar o mesmo caixa do ajuste ao histórico. Duas bordas finas fora do vidro frontal desenham os planos do chassi; ficam em rotações opostas de −0,7° e +0,55°. A camada frontal tem sombra de contato sobre o chassi.

O título e os destinos vivem em HTML. O símbolo do computador reutiliza um único modelo SVG local. A primeira tela usa duas miniaturas sobrepostas para situar a mudança de densidade da lista de venda. A segunda isola o valor anterior e o novo em um manifesto curto. A terceira identifica o destino confirmado, o parâmetro aplicado e as linhas de histórico.

## Roteiro de montagem

| Cena | Gatilho e ponto de atenção | Transformação e leitura final |
| --- | --- | --- |
| 1 · Configurar | Ao entrar, o controle Todos está selecionado. A pessoa pode escolher PDV 02 pelos controles de rádio. | O valor “Lista compacta” fica junto do escopo. O desenho da tela sustenta o sentido de visualização da venda. A legenda do destino acompanha a seleção imediatamente. |
| 2 · Distribuir | Na leitura por rolagem, o centro do segundo capítulo se aproxima da linha de leitura. A pessoa também pode acionar Distribuir na barra do console. | O painel de destino entra em até 480 ms. Uma passagem de luz de 920 ms percorre cada conexão participante. O PDV 02 começa 80 ms depois do primeiro; o PDV 03, 150 ms depois. Cada caixa incluído recebe “Destinatário”. A exclusão identifica um terminal como “Fora do envio”. |
| 3 · Confirmar | A leitura alcança o terceiro capítulo, ou a pessoa aciona Confirmar. | O traço de confirmação surge, seguido das linhas do histórico. O resumo informa a quantidade de caixas confirmados. O histórico inclui apenas quem participou daquele envio. |
| Retorno | A pessoa sobe a página ou seleciona uma etapa anterior. | A etapa anterior volta a receber foco visual. A escolha do escopo continua válida e pode ser editada novamente. |

A troca visual acontece no mesmo suporte físico. A quantidade de caixas vem do escopo selecionado desde o primeiro quadro. Os tempos das animações são decisões de interface para a demonstração. A duração real de envio ou aplicação depende da operação e da disponibilidade do terminal.

## Máquina de estados

### Continuidade entre as telas

Ao mudar de escopo, as duas lâminas do desenho de venda mudam de ângulo em 420 ms. A lâmina frontal passa de -21° para -8° no eixo Y e de -6° para -1° no eixo Z. A traseira recua e perde opacidade. Isso dá destaque à personalização do terminal e mantém a escolha legível no rádio.

A barra de avanço abaixo dos controles escala a partir da esquerda em 450 ms. Ela ocupa um, dois ou três terços da largura conforme a etapa. O controle selecionado continua identificado por texto, cor, borda e estado acessível.

Selecionar somente PDV 02 eleva sua tela em 6 px, aproxima-a 32 px da câmera e aplica escala 1,06. As outras telas recuam 35 px, descem 5 px e passam a escala 0,89 com opacidade 0,48. A troca conclui em 480 ms. A porta de cada terminal continua ancorada no mesmo eixo. O traço horizontal nos monitores excluídos e a legenda “Fora do envio” distinguem o estado mesmo sem cor. Na última cena, o selo cresce de 76% a 100% e gira de -16° a 0° em 480 ms, enquanto as linhas do histórico entram com atrasos sucessivos de 80 ms.

A demonstração mantém dois valores em memória, a etapa ativa (0 a 2) e o valor do grupo de rádio (todos ou caixa 02). Toda renderização das contagens e do histórico deriva desses dois valores. Alterar o escopo e retornar rapidamente à confirmação produz uma tela coerente sem aguardar a animação anterior.

| Escopo | Distribuição | Confirmação | Histórico visível |
| --- | --- | --- | --- |
| Todos | PDV 01, PDV 02, PDV 03 | 3 caixas | Uma confirmação por caixa |
| PDV 02 | PDV 02 | 1 caixa | Uma confirmação do PDV 02 |

As interações operam no navegador. Atualizar a página carrega o exemplo inicial, respeitando a posição de leitura corrente e o valor do rádio restaurado pelo navegador.

## Rolagem e entrada

Em tela ampla e alta, o console usa posicionamento sticky. A linha de leitura fica a meio caminho da altura útil do navegador. Entre dois capítulos, prevalece o centro de capítulo mais próximo dessa linha. O navegador controla a rolagem por roda, arrasto, barra lateral e teclado. As âncoras do site continuam podendo saltar a seção inteira.

Em largura inferior a 900 px, ou altura inferior a 650 px, a montagem vira um único console com seleção explícita de etapas. O texto editorial da etapa acompanha essa troca. Isso conserva o quadro utilizável ao aumentar o zoom ou abrir o teclado virtual.

Os botões de etapa recebem foco pelo teclado, apresentam o estado ativo por `aria-pressed` e respondem a Enter/Espaço. Os rádios compartilham um nome e uma legenda. As setas do teclado alteram o escopo. Quando a interação acontece por rolagem, o código preserva o foco do visitante.

## Movimento reduzido e recuperação

A preferência `prefers-reduced-motion: reduce` desliga entradas em perspectiva, pulsos na conexão e movimentos de histórico. Os mesmos rótulos de etapa, destino e confirmação ficam disponíveis na composição final.

Sem JavaScript, as três interfaces aparecem em sequência com o cenário padrão da loja. Os controles que dependeriam de script ficam ocultos e o destino é declarado em texto. A leitura do fluxo e os links externos ao módulo permanecem disponíveis.

A montagem usa CSS e HTML nativos, ícones locais existentes e fontes compartilhadas com a página. A lógica de rolagem agenda uma atualização por pintura e só observa a posição dos capítulos enquanto o percurso está visível. A animação de envio tem uma passagem finita ao entrar.

## Verificação antes de aprovar

1. Abra Configurar e navegue pelos rádios usando as setas. O resumo deve alternar entre três caixas e o PDV 02.
2. Com PDV 02 escolhido, abra Distribuir. Somente a conexão desse terminal recebe ênfase. Os outros dois continuam identificáveis como fora do envio.
3. Avance até Confirmar. Compare a quantidade de caixas com o número de linhas visíveis no histórico.
4. Volte à primeira etapa, selecione Todos e avance diretamente à terceira. Devem aparecer três confirmações.
5. Em janela ampla, percorra o texto para baixo e para cima. O console deve alternar a etapa nos dois sentidos sem puxar o foco.
6. Reduza a janela para 390 px e depois para 320 px. Acione Configurar, Distribuir e Confirmar. Verifique rótulos e ausência de rolagem horizontal.
7. Emule movimento reduzido, escolha PDV 02 e percorra as telas com teclado. A leitura e a seleção devem funcionar com a cena parada.
8. Recarregue com JavaScript desativado. Verifique o contexto da simulação e os resultados do escopo padrão nas três telas.

## Evidência da revisão local

O ensaio isolado usou Chromium e o HTML do módulo servido com as folhas de estilo da página. Foram exercitados os dois escopos, o salto direto à terceira etapa, o retorno pela rolagem, a atualização dos destinos e a contagem das linhas visíveis de histórico. Em 320, 390, 768, 900, 1024 e 1440 px, a largura do documento se manteve dentro da janela.

Com movimento reduzido emulado, a propriedade computada `animation-name` do painel ativo retornou `none`. Com JavaScript desativado, havia três painéis visíveis e nenhum seletor de etapa dependente de script na tela. Esses testes cobrem o componente em navegador de desktop e em viewports móveis emulados.

### Centro geométrico dos monitores e controles

O modelo do monitor tem viewBox de 84 × 68. O vidro útil começa em (16,11) e mede 52 × 30, com centro em (42,26). A marca ocupa x = 34…50 e y = 20,5…31,5. A caixa delimitadora tem exatamente o mesmo centro do vidro. Ambos herdam a matriz de perspectiva plana `matrix(1 .045 -.12 1 4 0)`. Alterar o ângulo do monitor gira a marca e o vidro juntos. A haste, o pé e a sombra ficam abaixo do vidro. A marca neutra dos excluídos também está centrada em (42,26).

O circuito usa o sistema 300 × 52. As três linhas saem de (150,0) e chegam a (50,52), (150,52) e (250,52), sobre o eixo de cada uma das três colunas iguais. A largura do circuito acompanha a grade. Cada ramal tem uma trilha fixa e um segundo traçado para o pacote. A distribuição individual habilita animação somente no segundo traçado do ramal 02. Quando o visitante sai da bancada ou oculta a aba, a animação CSS pausa. A configuração e o histórico continuam em memória.

O selo da confirmação usa uma segunda marca vetorial. Seu traçado ocupa x de 4 a 20 e y de 7 a 17 no quadro de 24 unidades. O centro é (12, 12), coincidente com o centro do círculo. As marcas continuam legíveis quando fontes de reserva ou configurações tipográficas do sistema alteram as métricas de texto.

Nos expansores das rotinas e das notas, o sinal usa dois traços perpendiculares de 12 × 2 e 2 × 12 px, ambos centrados por margens automáticas. Ao abrir, apenas o traço horizontal permanece. Essa construção centraliza o sinal independentemente da fonte ou do zoom. A conferência visual deve incluir o botão fechado e o aberto.

## Entrada da moldura

O contêiner do console fornece uma linha de tempo de visibilidade para a moldura. Do início até 80% da entrada, a perspectiva de 1400 px leva o painel de 13° no eixo X, −6° no Y, 28 px de deslocamento e escala 0,965 ao repouso frontal. Os controles passam a ocupar suas coordenadas finais antes de ler todo o primeiro capítulo. O efeito depende de suporte a linhas de tempo CSS e da preferência de movimento. Nos demais casos, a frente do console já aparece alinhada.


## Composição em cada largura

Acima de 650 px o conteúdo e a bancada ocupam 1 e 1,05 fração do console. Abaixo desse limite a bancada vem logo após o painel. Os três computadores continuam lado a lado. O circuito passa de 45 para 22 px de altura e cada computador passa a 52 px de largura. O foco por teclado e a ordem do histórico seguem a ordem do HTML.

A revisão da V2 exercitou os dois escopos, os estados de distribuição e confirmação e os seletores por teclado em Chromium a 320, 390, 768, 900, 1024 e 1440 px. Um segundo percurso de rolagem contínua em 1440 px atravessou os capítulos 1 → 2 → 3 → 2 → 1. Na distribuição individual com movimento habilitado, os três nomes de animação computados foram, em ordem, `none`, `walk-route-send` e `none`.
