# 3D Lesson

Turn a topic or study guide into an interactive 3D lesson. The skill guides an AI agent through writing a script, building an animated scene and testing it in a browser. The result is an editable project and a **single HTML file that works offline**.

## Café Sol · Brazilian Portuguese

Would a second cashier shorten the wait for coffee? Follow Camila’s order, watch the queue form and try three changes during the morning rush.

![Camila orders an espresso at Café Sol and two baristas work through the morning queue](docs/images/cafe-sol.gif)

[Download the interactive café](https://github.com/cbbathaglini/skill_3d_lessons/raw/refs/heads/main/docs/examples/cafe-sol.html) · [Read the original prompt](3d-lesson/assets/cafe-sol/PROMPT.md) · [Build the example](#cafe-sol)

## Scheduled Pix · English

![Eight characters in the Nuvia Tech office as the team works on a scheduled Pix transfer](docs/images/scheduled-pix.gif)

[Download the interactive office lesson](https://github.com/cbbathaglini/skill_3d_lessons/raw/refs/heads/main/docs/examples/scheduled-pix.html) · [Build it from source](#scheduled-pix)

## Use the skill

Install [3D Lesson from ClawHub](https://clawhub.ai/cbbathaglini/skills/3d-lesson) in your workspace.

```sh
clawhub install 3d-lesson
```

You can also copy the entire [`3d-lesson` folder](3d-lesson/) into your agent’s skills directory. For Codex, the default location is `~/.codex/skills/3d-lesson`. Keep [SKILL.md](3d-lesson/SKILL.md), the scripts, the references and the template together.

In a new conversation, give the agent a topic. You can also specify the audience, setting and question you want learners to answer.

> Use $3d-lesson to teach queues and stacks at a service desk. Keep the same three tickets and let learners choose the rule for calling the next customer.

English is the default language. To use another language, include it in your request.

The standard examples have three guided steps. The café and office each have ten scenes. Both formats include a quiz with feedback. Learners can rotate the scene, follow an object, pause, scrub through time and compare outcomes. Reading mode keeps the lesson available when WebGL is unavailable.

## Examples

<a id="cafe-sol"></a>

### Café Sol

**Run the finished lesson.** [Download the standalone HTML](https://github.com/cbbathaglini/skill_3d_lessons/raw/refs/heads/main/docs/examples/cafe-sol.html) and open it in a browser. In scene 2, select Camila and choose **Seguir pedido 01**. In scene 9, compare **Segundo caixa**, **Dupla na entrega** and **Segunda máquina**. Keep the arrival rate at three customers per minute for a fair comparison.

**Try the installed skill.** Give your agent this short request to run the bundled example.

> Use $3d-lesson to build the Café Sol example with --cafe-sol. Keep the lesson in Brazilian Portuguese. Test it and give me the offline HTML and editable project.

**See how it was made.** The [original Portuguese prompt](3d-lesson/assets/cafe-sol/PROMPT.md) asked for a new café based on the Scheduled Pix office. Compare it with the [finished source](3d-lesson/assets/cafe-sol/) and [scene script](3d-lesson/assets/cafe-sol/story.json). The Café Sol animation shows excerpts from the actual simulation.

**Build from source.** With Node.js 20 or later and npm, run these commands from the repository root. For a default ClawHub installation, run them from the workspace’s `skills` directory.

```sh
node 3d-lesson/scripts/create.mjs ./cafe-sol --cafe-sol
cd cafe-sol
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
```

Open `dist/index.html`. Run `npm run preview` to test the lesson in Chrome or Chromium and save screenshots.

<details>
<summary>What changed in the nine-minute experiment?</summary>

Each run begins with seven orders waiting for preparation. The model assigns a barista to each active espresso machine. Results are calculated from the same arrivals in all four runs.

| Change | Drinks delivered | Orders still waiting for preparation | Mean queue time for delivered orders |
| --- | ---: | ---: | ---: |
| Original setup | 18 | 16 | 221 s |
| Second cashier | 18 | 16 | 221 s |
| Extra pickup staff | 18 | 16 | 221 s |
| Second machine and barista | 34 | 0 | 64 s |

The second machine clears earlier orders, so deliveries can briefly exceed new arrivals. Try four customers per minute to see what happens when demand matches the new capacity.

</details>

### Scheduled Pix

A bank asks Nuvia Tech to let customers cancel pending transfers. Watch the envelope travel from Fernanda to Ana, compare the two developers’ screens and follow four team members into the meeting room. Where did the cancellation rule disappear?

The Scheduled Pix animation shows all ten scenes at twice the original speed. The [offline HTML](docs/examples/scheduled-pix.html) plays the full **85-second** case in English. Download it and open it in a browser. Use **Overview** to see all eight characters, **Follow the action** to track the current scene, or choose scene 7 to jump to the team meeting. Answer the quiz to reveal the proposed interface.

This example adapts the opening case from the MR-MPS-SW 2023 simulator. The fictional bank sets the cancellation rule. The broader maturity course and exam collection are outside this example.

Run these commands from the repository root with Node.js 20 or later and npm.

```sh
node 3d-lesson/scripts/create.mjs ./scheduled-pix --team-office
cd scheduled-pix
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
npm run preview
```

[Explore the ten scenes](3d-lesson/assets/team-office/story.json) · [Adapt the full office](3d-lesson/references/team-office.md)

### Queues and stacks

![Three characters at a service desk showing how tickets join a queue](docs/images/queues-and-stacks.png)

Tickets arrive in order A, B, C. A leaves the queue first. Switch to **Stack · LIFO** in step 3 to see C leave the top of the stack, revealing B. [Explore the office script](3d-lesson/assets/template/lesson.json).

![Bia receives ticket C while tickets A and B remain stacked on the counter](docs/images/stack-lifo.png)

### Cache memory

The CPU requests block A. When the cache holds A, it can respond directly. Change the cached block to B and watch the data travel from RAM through the cache to the CPU. This example uses a single cache line. [Explore the circuit board script](3d-lesson/references/board.json).

![Three robots represent the CPU, cache and RAM during a cache miss](docs/images/cache-memory.png)

<details>
<summary>See the mobile layout</summary>

<img src="docs/images/cache-mobile.png" width="390" alt="The circuit board above the playback controls and guided lesson on a narrow screen">

</details>

## Run the examples locally

Use **Node.js 20 or later** and **npm**. From the repository root, create a new project for the queues and stacks example.

```sh
node 3d-lesson/scripts/create.mjs ./my-lesson
cd my-lesson
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
```

Open `dist/index.html` in the project folder. Installing dependencies requires internet access or a populated npm cache. Once the build finishes, the HTML file contains everything needed to view and share the lesson.

To build the cache memory example in a separate folder, return to the repository root and run the following commands.

```sh
node 3d-lesson/scripts/create.mjs ./cache-lesson
cp 3d-lesson/references/board.json ./cache-lesson/lesson.json
cd cache-lesson
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
```

## Adapt a lesson and test it

The `create.mjs` script copies the starter project. For the standard template, the agent writes your new content in `lesson.json` and adapts the scene code when the topic calls for different objects or movements. For manual edits, see the [scene guide](3d-lesson/references/scenes.md).

Run `npm test` and `npm run build` in the lesson folder after editing. With Chrome or Chromium installed, `npm run preview` uses Playwright to test the offline HTML and save images in `screenshots/`. If you need a compatible browser, run `npx playwright install chromium` in the lesson folder.
