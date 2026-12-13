---
name: 3d-lesson
description: Crie uma aula animada interativa em 3D a partir de um tema ou material de estudo. Use para simuladores didáticos em escritório isométrico com personagens ou placa com robôs, cenas guiadas, experimentos e treino em HTML offline.
metadata: {"openclaw":{"emoji":"🎓","requires":{"bins":["node","npm"]}}}
---

# 3D Lesson

Transforme o assunto em uma história que o aluno possa interromper, manipular e explicar. Entregue o **simulador funcional** e o projeto editável. Quando o pedido se limitar a roteiro ou planejamento, respeite esse limite.

## Do tema à cena

1. Se receber só o tema, assuma público iniciante, português brasileiro e uma aula curta com uma dúvida concreta. Para temas amplos, delimite o recorte, divida os objetivos em aulas e mantenha o mesmo caso. Informe o recorte ao entregar. Pergunte apenas se uma ambiguidade material impedir a escolha.
2. Identifique o conceito, a confusão provável e a evidência que resolve a dúvida. Confira afirmações técnicas, normativas ou atuais nas fontes fornecidas ou em referências primárias. Registre edição e seção quando relevantes. Diferencie regra real, hipótese do modelo e exemplo fictício. Não invente prova, autoria ou referência.
3. Respeite o cenário solicitado. Prefira **office** para pessoas, decisões, aprovações e passagem de documentos. Prefira **board** para componentes, mensagens, filas e disputas por recursos. Em dúvida, use escritório. Se a representação puder induzir um erro, adapte a geometria e o movimento ao fenômeno.
4. Escreva três passos por aula. Primeiro mostre um problema e peça uma previsão. Depois encene a operação que explica o resultado. Por último mude uma condição, mantendo as demais, para o aluno testar sua previsão. Termine com uma questão de transferência para um caso novo, correção fundamentada e retorno ao passo relevante.
5. Descreva cada passo por agente, ação, objeto, estado anterior e consequência observável. Dê falas curtas aos personagens. Use o painel para explicar a causa e a dica para desfazer a confusão. Sem ler o painel, deve ser possível perceber o que mudou.

## Construção

O agente escreve o roteiro. O gerador local cria o projeto com um exemplo de filas e pilhas. Ele não consulta modelos, serviços ou chaves. Use Node.js 20+ e npm. Resolva `{baseDir}` como a pasta deste SKILL.md. Escolha uma pasta de saída nova no projeto do usuário, fora da skill.

```sh
node "{baseDir}/scripts/criar.mjs" "./3d-lesson"
cd "./3d-lesson"
npm ci --ignore-scripts --no-audit --no-fund
```

A instalação usa o registro npm ou o cache local. Leia [o contrato de cenas](references/cenas.md) e o exemplo na cópia de `tema.json`. **Substitua integralmente o exemplo** pelo roteiro do tema solicitado, inclusive elenco, fontes, limites, exercício e alternativas. Para revisões, edite a cópia existente e preserve o conteúdo que o usuário quer manter.

Use pelo menos uma comparação acionável quando fizer sentido. Faça a escolha alterar a cena e a explicação. Para cálculos, caminhos simultâneos, mapas de níveis ou objetos específicos, implemente a lógica necessária na cópia do projeto. Uma troca de rótulos que conserva o mesmo efeito visual é insuficiente.

## Verificação e entrega

```sh
npm test
npm run build
npm run preview
```

O último comando testa o arquivo local com Playwright em Chromium ou Chrome instalado e salva capturas. Caso ambos faltem, use outro navegador disponível ou, se puder instalar o navegador de teste, execute `npx playwright install chromium` no projeto e repita. Informe limitações reais.

- Examine início, meio e fim da ação, a variação e o celular. Corrija peças ocultas, textos cortados, colisões e rótulos ilegíveis. Confira também rotação, foco, pausa, retorno e arraste do tempo. Compare a sequência com a fonte e resolva a questão de forma independente.
- Abra `dist/index.html` via arquivo local sem servidor. O HTML deve conter dependências, fonte e avisos de licença, com leitura acessível se WebGL falhar.
- Entregue o caminho do HTML e das fontes editáveis, um exemplo de interação e o que foi verificado. Se compactar, exclua `node_modules`. Publique somente quando solicitado.
