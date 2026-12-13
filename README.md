# 3D Lesson

Crie uma aula interativa em 3D a partir de um tema ou material de estudo. A skill orienta o agente a escrever o roteiro, montar a cena e entregar um projeto editável e um **HTML que abre offline**, sem servidor.

![Aula sobre filas e pilhas com três personagens e fichas de atendimento em um escritório 3D](docs/images/filas-e-pilhas.png)

## Como usar com um agente

Copie a pasta [`3d-lesson`](3d-lesson/) para o diretório de skills do seu agente. No Codex, o caminho padrão é `~/.codex/skills/3d-lesson`. Mantenha o [SKILL.md](3d-lesson/SKILL.md), os scripts, as referências e os arquivos do modelo juntos.

Em uma nova conversa, informe o tema. Se quiser, especifique o público, o cenário e a pergunta que a turma deve conseguir responder.

> Use $3d-lesson para explicar filas e pilhas em um escritório de atendimento. Mostre as mesmas três fichas e deixe o aluno escolher qual regra usar para chamar a próxima pessoa.

Cada aula tem três passos guiados e uma questão comentada. O aluno pode girar a câmera, aproximar a ação, pausar, voltar no tempo e testar outra decisão. Se o navegador não oferecer WebGL, a aula continua disponível em modo de leitura.

## Exemplos

### Filas e pilhas

As fichas chegam na ordem A, B e C. Na fila, A sai primeiro. Ao escolher **Pilha · LIFO**, o aluno vê C sair do topo e B ficar à vista. [Ver o roteiro do escritório](3d-lesson/assets/modelo/tema.json).

![No terceiro passo, a ficha C chega a Bia e as fichas A e B continuam empilhadas](docs/images/pilha-lifo.png)

### Memória cache

A CPU pede o bloco A. Se a cache guarda A, ela responde diretamente. Se guarda B, a resposta precisa passar da RAM pela cache até chegar à CPU. O exemplo usa uma cache de uma única linha. [Ver o roteiro da placa](3d-lesson/references/placa.json).

![Placa com robôs representando CPU, cache e RAM durante uma falta na cache](docs/images/memoria-cache.png)

<details>
<summary>Ver a aula de memória cache no celular</summary>

<img src="docs/images/cache-celular.png" width="390" alt="Tela estreita com a placa 3D acima dos controles e do painel da aula">

</details>

## Executar os exemplos localmente

Use **Node.js 20 ou superior** e **npm**. Na raiz deste repositório, crie uma pasta nova para o exemplo de filas e pilhas.

```sh
node 3d-lesson/scripts/criar.mjs ./minha-aula
cd minha-aula
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
```

Abra `minha-aula/dist/index.html` no navegador. A instalação inicial das dependências precisa de internet ou de um cache npm já preenchido. Depois da compilação, basta compartilhar o HTML.

Para reproduzir o exemplo de memória cache em outra pasta, volte à raiz do repositório e execute os comandos abaixo.

```sh
node 3d-lesson/scripts/criar.mjs ./aula-cache
cp 3d-lesson/references/placa.json ./aula-cache/tema.json
cd aula-cache
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
```

### Criar outro tema e conferir o resultado

O script `criar.mjs` copia o modelo inicial. O agente escreve o novo conteúdo em `tema.json` e adapta o código da cena quando a explicação exige outros objetos ou movimentos. Para editar manualmente, consulte o [guia de cenas](3d-lesson/references/cenas.md).

Na pasta da aula, execute `npm test` e `npm run build` após cada mudança. Com Chrome ou Chromium disponível, `npm run preview` testa o HTML offline com Playwright e salva imagens em `capturas/`. Se faltar um navegador compatível, instale o Chromium com `npx playwright install chromium`.
