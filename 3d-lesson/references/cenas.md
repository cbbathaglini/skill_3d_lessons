# Roteiro e direção de cena

## Formato de tema.json

Veja [o escritório de atendimento](../assets/modelo/tema.json) para fila e pilha ou [a placa de memória cache](placa.json) para trajetos com uma parada intermediária. Texto simples, sem HTML. Todos os índices começam em zero.

| Campo | Função |
| --- | --- |
| title, world | Assunto no cabeçalho. Ambiente `office` ou `board`. |
| stations | Três entradas na ordem esquerda, centro, direita, cada uma com `name`, `role` curto e `info` para inspeção. Na placa, use também `device` opcional com `ram`, `screen` ou `server` para incluir o equipamento correspondente. |
| model, sources | Limites e suposições em texto. Lista de referências consultadas em strings. Se não há fonte externa, indique a origem do conteúdo em model e use lista vazia. |
| lessons | Lista de aulas com `title`, `steps` de três itens e `quiz`. O título deve antecipar uma pergunta ou resultado. |
| quiz | `ask`, `options` com 2 a 5 alternativas distintas, `answer` como índice correto, `why` explicando a regra e o erro provável, `review` como índice do passo a rever. |

Cada passo controla dez segundos de animação. O avanço é manual por padrão. O modo automático encadeia os passos.

| Campo do passo | Como escrever |
| --- | --- |
| title, text, tip, detail | Título curto, explicação, distinção importante e aplicação resolvida ou limite do modelo. |
| speaker, line, event | Índice do falante de 0 a 2, fala em primeira pessoa e legenda objetiva da operação. |
| from, to, token | Origem e destino. 0 a 2 identificam as estações, 3 é o balcão frontal. O objeto móvel tem um rótulo de até 8 caracteres. |
| via | Opcional. Índice da estação intermediária de 0 a 2. Em um percurso de 2 para 0 passando por 1, use `"from":2,"via":1,"to":0`. O objeto para de 4,2 a 4,8 s no ponto intermediário. Incompatível com bloqueio. |
| before, after | Listas de 0 a 5 peças no balcão antes e depois, cada rótulo com até 8 caracteres. A cor deriva do texto. Use códigos distintos para instâncias distintas. |
| layout | Opcional. `row` dispõe itens da esquerda para a direita na câmera inicial. `stack` ordena da base ao topo. |
| blocked | Opcional. Com `true`, o trajeto é interrompido e a peça volta. Conserve o estado se nenhuma mudança foi efetivada. |
| choice, variant | Se houver comparação, nomeie o estado base em `choice`. Defina em `variant` outro `choice` e apenas os campos do passo que mudam. A mesclagem é superficial. |

A peça sai em 1,6 s e chega em 7,3 s. Quando sai do balcão, inclua o token em before e retire-o em after. Quando chega ao balcão, faça a operação inversa. Para uma mensagem entre estações, as listas podem representar o registro da ação. Use from e to iguais para uma operação interna. Ao avançar, preserve a continuidade do estado base ou explique o reinício. Cada passo tem estado próprio. Uma escolha do aluno vale somente naquele passo.

## Como compor outros casos

- **Escritório**. Uma editora recebe a versão V2 de um texto. A revisão anota V2 e a gráfica ainda tenta imprimir V1. Compare bloquear a versão divergente e enviar a corrigida. A prova da correção é a coincidência entre a versão revisada e a impressa. Não confunda envio e aprovação.
- **Placa**. Um cliente pede X. Compare uma cópia local disponível e uma consulta à origem. Altere a rota da resposta, o estado da cópia e a fala. Se ambas as mensagens precisarem ser visíveis, modele dois trajetos. Explique o que o tempo comprimido omite.
- **Outro domínio**. Em uma aula de geometria, represente as figuras e a medida que varia. Use a equipe para propor e conferir previsões. Uma ficha escrita “área” sozinha não demonstra a relação entre base e altura.

## Alterações além dos dados

Na cópia do projeto, `mundo.js` monta o cenário com Three.js. Use os grupos de `room` ou `circuit` para equipamentos, `person` e `bot` para gestos e `draw(s,u)` para reconstruir a cena com tempo normalizado de 0 a 1. O piso é XZ e Y aponta para cima. Conserve a projeção ortográfica, a escala e o contraste. Para uma caminhada, planeje desvios pela mobília e articule quadris, joelhos e braços mantendo o contato dos pés com o chão.

Crie os objetos uma vez e derive posição, visibilidade e valor do passo e do tempo. Evite acumular deslocamento por quadro. Guarde o cálculo da regra em função pura reutilizada pela cena, painel e correção. Para mais estações, adapte também a câmera, os índices do balcão, as etiquetas, a alternativa textual e o validador.

Em `main.js`, `go` seleciona a cena e `frame` controla o relógio. Ao adicionar um controle, atualize também a leitura sem WebGL e `conferir.mjs`. Em `style.css`, mantenha os controles utilizáveis por toque e teclado. O HTML final é montado em `build.mjs`. Use dados e texturas locais. Evite dependências de rede na execução.
