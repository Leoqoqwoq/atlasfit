# AtlasFit

Versão própria de uma biblioteca de exercícios com mapa muscular, criada para desenvolvimento e testes. O projeto usa o MuscleWiki apenas como referência de estrutura e interação. Marca, textos e dados são originais deste repositório. As demonstrações usam animações 3D de [free-exercise-3d](https://github.com/webmatehq/free-exercise-3d) (CC0), vídeos CC0 de [workout-free-videos](https://github.com/namnq/workout-free-videos) e clipes com licença livre do Pixabay, do Pexels, do Your Move e do DVIDS. O mapa corporal usa a biblioteca [react-muscle-highlighter](https://github.com/soroojshehryar/react-muscle-highlighter), derivada de [react-native-body-highlighter](https://github.com/HichamELBSI/react-native-body-highlighter), ambas sob licença MIT. Os avisos de licença estão em `public/THIRD_PARTY_LICENSES.txt`.

## No ar

O site publicado está em [https://atlasfit-leo.web.app](https://atlasfit-leo.web.app). O código fica em [https://github.com/Leoqoqwoq/atlasfit](https://github.com/Leoqoqwoq/atlasfit).

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## O que está implementado

- Página inicial com mapa corporal clicável, frente e costas, gênero, modo avançado, articulações e filtro de equipamento. Ao tocar um músculo, a página mostra a função e exercícios para começar.
- Diretório de exercícios, listas por músculo, paginação, filtro de dificuldade, exercícios destacados e ficha com erros comuns, versões mais fáceis ou mais difíceis e alternativas.
- Sessão de treino com séries marcáveis, repetições, carga, descanso, última carga, sugestão de progressão e troca de exercício.
- Montador e geradores mostram séries por músculo. O equipamento escolhido fica salvo neste navegador.
- Busca com sugestões.
- Treinos, meus treinos, rotinas e detalhe de rotina.
- Gerador de treino, gerador de rotina e montador manual com rascunho local.
- Calculadoras de calorias, macros e 1RM.
- Artigos, página de macronutrientes, termos, privacidade e aviso.
- Cadastro e login locais, favoritos, tema claro/escuro/sistema e interface em português e inglês.
- Layout responsivo para computador e celular.

## Limitações

- Não há autorização verificável para copiar marca, mapas, vídeos, imagens ou textos do MuscleWiki. Esses materiais não foram usados.
- Contas ficam no `localStorage` deste navegador. Não existe servidor de autenticação, e-mail mágico, Google ou Apple.
- A página Premium não processa pagamento.
- Os vídeos do site de referência não foram usados. Os 145 exercícios do catálogo têm uma demonstração com licença livre verificada. O face pull com elástico usa um clipe local do wger. A elevação tibial, a elevação de ponta na parede e a elevação em Y usam o player incorporado da Vinys, com o crédito exigido. A flexão diamante, o agachamento afundo, a pinça com anilha e o rolo de punho usam animações 3D da CrossFitOS, em CC BY-SA 4.0, com o crédito de anatomia exigido.
- O mapa corporal separa apenas os grupos musculares principais. No modo avançado, clicar em um grupo abre um menu com os submúsculos, e a lista de exercícios inclui os exercícios do grupo pai.
- O catálogo reúne variações próprias para cada grupo muscular. Ainda não é a biblioteca completa do site de referência.
- As demonstrações cobrem todos os exercícios do catálogo.
- The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.
- As etapas internas dos geradores do site original não foram percorridas por completo. Os fluxos daqui usam as escolhas descritas nas páginas de entrada: gênero, objetivo, experiência, equipamento e músculos.
- Não há chave da API do MuscleWiki. Nenhuma chamada a essa API é feita.

## Dados locais

O navegador guarda idioma, tema, gênero, sessão, favoritos, treinos salvos, equipamento, sessões concluídas e o rascunho do montador com o prefixo `atlasfit:`.
