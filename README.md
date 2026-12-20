# MonaSync Site

A jornada em 3D acompanha uma venda fictícia do caixa à gestão. A rolagem controla leitura, pagamento por aproximação, impressão, envio e sincronização. Os modelos de Blender estão em `public/` e os geradores em `art/`. A página de [recursos](public/recursos.html) mantém a demonstração de parametrização, as integrações e as notas de versão.

[Abrir o site do MonaSync](https://monalisa-sistemas.github.io/MonaSync-Site/)

## Prévia local

Com Node 26 e Chrome instalados, execute `npm ci` e `npm run verify` para gerar a exportação e testar a página. Execute `npm start` para [ver a prévia](http://127.0.0.1:3180/MonaSync-Site/). Para editar com atualização automática, use `npm run dev` na raiz local sem o prefixo.

O botão de download abre `baixar.html`. Cada tentativa consulta a versão estável marcada como `latest` no canal MonaSync-Updates. Se o site não conseguir confirmar o instalador, ele abre a página oficial da versão atual. As notas locais servem apenas para leitura. O workflow manual do Pages publica somente `out/`, gerado por `npm run build`.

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
