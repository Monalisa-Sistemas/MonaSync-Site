# Pesquisa de referências

## Sites de software

O Blender reúne plataforma, tipo de pacote, tamanho e novidades junto à versão estável. O MonaSync tem um único instalador Windows para o público principal, por isso esses dados cabem junto de uma única ação de download. [Blender Download](https://www.blender.org/download/)

A página do Linear usa títulos curtos, identifica o sistema operacional no download e oferece acesso ao changelog. Aqui a navegação liga diretamente os recursos, as versões e a distribuição do produto. [Linear Download](https://linear.app/download)

O site do PDV já usa GitHub Pages na organização Monalisa-Sistemas. O canal público do MonaSync é independente do site e distribui instaladores com a versão no nome. [Site do PDV](https://monalisa-sistemas.github.io/MonalisaPDVInstall/) · [Distribuição do MonaSync](https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases)

## Leitura dos vídeos

Amostragem com FFmpeg em 5%, 30%, 55% e 80% de cada arquivo. Os tempos abaixo são segundos desde o início. Os vídeos servem como referências de composição e ritmo.

| Referência | Tempos | Observação | Aplicação |
| --- | --- | --- | --- |
| [Standby](https://pub-1e5b4001b36b47e28e6a2fb775966a79.r2.dev/previews/standby.mp4) | 0,61 · 3,68 · 6,75 · 9,82 | A figura avança no centro enquanto a interface lateral conserva a posição. | Dar estabilidade ao texto e ao botão enquanto a peça se move. |
| [Selene](https://pub-1e5b4001b36b47e28e6a2fb775966a79.r2.dev/previews/selene.mp4) | 0,48 · 2,86 · 5,24 · 7,62 | A silhueta de primeiro plano recorta a Terra iluminada. A transição abre espaço para conteúdo editorial. | Separar a peça iluminada do plano técnico escuro e deixar a rolagem natural. |
| [Synapse](https://pub-1e5b4001b36b47e28e6a2fb775966a79.r2.dev/previews/synapse.mp4) | 0,87 · 5,20 · 9,53 · 13,86 | Uma forma metálica de reflexo largo organiza a composição junto de uma tipografia em grande escala. | Usar uma escultura original em fluxo contínuo, com reflexos de âmbar e apenas uma animação dominante. |

Os três vídeos têm 30 quadros por segundo. Durações de 12,27 s, 9,53 s e 17,33 s, respectivamente. Para extrair um quadro, usar `ffmpeg -ss TEMPO -i VIDEO.mp4 -frames:v 1 quadro.png`.

## Técnica

A perspectiva muda a escala aparente dos planos e a relação entre objetos próximos e distantes. A cena usa projeção em perspectiva, luz direcional e reflexos para tornar a curvatura legível. [MDN, perspectiva](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/perspective)

Animações que alteram o layout aumentam o trabalho do navegador. O desenho contínuo fica restrito à região da ilustração. Preferência por movimento reduzido, pausa e saída da área visível interrompem a animação. [web.dev, animações e desempenho](https://web.dev/articles/animations-and-performance) · [web.dev, movimento](https://web.dev/learn/css/animations)
