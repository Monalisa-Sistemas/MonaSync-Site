# MonaSync Site

Site estático de distribuição do MonaSync para Windows, com instalação 3D do fluxo Gestores → MonaSync → PDVs, demonstração de parametrização por PDV, mapa de integrações e notas públicas de versão.

[Abrir o site do MonaSync](https://monalisa-sistemas.github.io/MonaSync-Site/)

## Prévia local

Na raiz, executar `python -m http.server 4173 --bind 127.0.0.1 --directory public` e abrir [a prévia](http://127.0.0.1:4173/). O navegador carrega os recursos diretamente de `public/`. Também é possível abrir [o index local](public/index.html) diretamente pelo Explorador. A API pública do GitHub fornece a versão e as notas do último instalador completo elegível. Se a consulta falhar, a página identifica o instalador de referência.

## Caderno do site

| Documento | O que consultar |
| --- | --- |
| [Pesquisa e referências](docs/PESQUISA.md) | 27 quadros dos três vídeos, análise temporal, relações de cor, leituras de produto e referências técnicas. |
| [Design](docs/DESIGN.md) | Paleta semântica, hierarquia, escala, materiais, componentes, enquadramentos e adaptação móvel. |
| [Animações](docs/ANIMACOES.md) | Decupagem, geometria, tempos, progresso de rolagem, pausa e alternativas estáticas. |
| [Demonstração](docs/DEMONSTRACAO.md) | Parâmetro ilustrado, escopo da configuração, mudança de capítulo, envio e confirmação. |
| [Integrações](docs/INTEGRACOES.md) | Sentidos do fluxo, dados transportados, construção e movimento do diagrama. |
| [Versões e Pages](docs/VERSOES-E-PAGES.md) | Validação do instalador, notas públicas, falhas de rede e publicação após aprovação. |
| [Validação](docs/VALIDACAO.md) | Resultado da inspeção da página integrada, volume de recursos e limites dos testes. |

As skills locais usadas como referências de trabalho foram `3d-web-experience`, `scroll-experience`, `design-md` e `imagegen`. A organização semântica de design foi aplicada ao repositório local. As imagens de circuito, caixa, delivery e infraestrutura são ilustrações geradas para o site. O ícone e as fontes vêm dos ativos do produto.
