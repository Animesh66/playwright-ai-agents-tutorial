# Playwright AI Agents and MCP tutorial

Code for the YouTube series **Playwright AI Agents and MCP** on [Learn with Animesh](https://www.youtube.com/@learn_with_animesh): 20 lectures, from the first browser for your AI to a complete project with the planner, generator and healer agents.

The `main` branch has the finished project from the last lecture. Every lecture also has its own branch, with the project exactly as it is at the end of that lecture.

## Before you start

- Install [Node.js](https://nodejs.org) 24, Git and [VS Code](https://code.visualstudio.com), and sign in to GitHub Copilot in VS Code. The free plan is enough to start. The tools also work with other AI assistants, for example Claude Code.
- Start the demo shop, which we test in this series: follow the README of [demo-front-end](https://github.com/Animesh66/demo-front-end). It needs MongoDB. The shop opens on http://localhost:5173 and its API on http://localhost:3000.

## Get the code of a lecture

```bash
git clone https://github.com/Animesh66/playwright-ai-agents-tutorial.git
cd playwright-ai-agents-tutorial
git checkout lecture-05-first-test
npm install
npx playwright install chromium
```

To code along with a lecture, start from the branch of the lecture before it. For example, for lecture 6 start from `lecture-05-first-test`.

From lecture 6 on, the AI has its own test user. Copy `.env.mcp.example` to `.env.mcp`, choose a password in it, and create the user:

```bash
npm run agent-user
```

## Run the tests

```bash
npm test                 # all tests
npm run check            # TypeScript check
npx playwright test --ui # Playwright UI mode
```

Two tests in the finished project are expected to fail. They show real bugs of the demo shop, which are described in `docs/bugs`.

## The files for the AI

| File or folder | What it does | Lecture |
| --- | --- | --- |
| `.mcp.json` | Playwright MCP, the browser for your AI | 2 |
| `docs/charters/` | The job for exploratory testing | 4 |
| `.agents/skills/` | The skill for Playwright CLI | 10 |
| `.github/agents/` | Planner, generator and healer | 12 |
| `docs/requirements/`, `specs/` | Requirements and test plans | 13 |
| `.github/copilot-instructions.md` | Our own rules for all agents | 16 |
| `playwright-mcp.config.json` | Allowed sites and tools | 19 |
| `.github/workflows/` | The tests in GitHub Actions | 20 |

If Copilot opens the built-in browser of VS Code and not the Playwright browser, set `workbench.browser.enableChatTools` to `false` in your VS Code settings.

AI answers are different every time, so your AI can write other code than you see in the video. Read every change before you keep it.

## The prompts

<details><summary>A red test (lecture 8)</summary>

```text
The test payment-error is red. Do not change any code yet.

1. Run it and read the error message.
2. Look into the trace with npx playwright trace:
   actions, requests, console.
3. Tell me: is the test wrong, the shop wrong,
   or the environment? Show me the fact that proves it.

Then wait for my answer.
```

</details>

<details><summary>Planner (lecture 13)</summary>

```text
Write a test plan for docs/requirements/sale-items.md.

Seed: tests/ui/seed.spec.ts
Save it as specs/sale-items.plan.md

- At most 6 tests. Every test names its rule.
- Use the products Mechanical Keyboard (sale)
  and Coffee Maker (normal).
- The expected values come from the requirement,
  not from the page. If they are different, tell me.
- Put everything unclear under "Open questions".
```

</details>

<details><summary>Generator (lecture 14)</summary>

```text
Generate the tests from specs/sale-items.plan.md,
sections 1.1, 1.2, 2.1 and 3.1.

Seed: tests/ui/seed.spec.ts
Folder: tests/ui/sale-items/

- Every test opens the shop page itself.
- Locators: role and visible text.
- Open the cart with a click, never with page.goto.
- Do not change any other file.
```

</details>

<details><summary>Healer (lecture 15)</summary>

```text
Two tests in tests/ui/sale-items are red:
shop-badges and cart-total.

Find the reason and repair the tests.

- Change only locators and waits.
- Never change an expected price.
- No fixed waits, no longer timeouts.
- Tell me the reason for each change in one sentence.
```

</details>

<details><summary>Planner, full project (lecture 18)</summary>

```text
Write a test plan for docs/requirements/product-search.md.

Seed: tests/ui/seed.spec.ts
Save it as specs/product-search.plan.md

- One test for each rule.
- Expected values come from the requirement.
- Then stop. Do not write any test code.
```

</details>

## All lectures

| Lecture | Topic | Branch |
| --- | --- | --- |
| 1 | Playwright AI Agents and MCP: AI testing explained for beginners | [`lecture-01-introduction`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-01-introduction) |
| 2 | Playwright MCP setup in VS Code with GitHub Copilot, step by step | [`lecture-02-setup-mcp`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-02-setup-mcp) |
| 3 | How AI sees a web page: Playwright MCP accessibility snapshots explained | [`lecture-03-snapshots`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-03-snapshots) |
| 4 | Exploratory testing with AI and Playwright MCP: find a real bug | [`lecture-04-exploratory-testing`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-04-exploratory-testing) |
| 5 | Generate Playwright tests with Playwright MCP and check every line | [`lecture-05-first-test`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-05-first-test) |
| 6 | Playwright MCP login: storage state, secrets file and a safe test user | [`lecture-06-login-state`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-06-login-state) |
| 7 | Mock APIs with Playwright MCP: server errors, empty data and offline mode | [`lecture-07-mock-api`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-07-mock-api) |
| 8 | Debug Playwright tests with AI: traces, console, network and video | [`lecture-08-debugging`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-08-debugging) |
| 9 | Playwright MCP vision mode: test canvas, charts and maps | [`lecture-09-vision-mode`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-09-vision-mode) |
| 10 | Playwright CLI for AI agents: control a browser from the terminal | [`lecture-10-playwright-cli`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-10-playwright-cli) |
| 11 | Playwright MCP vs Playwright CLI: I counted every token | [`lecture-11-mcp-or-cli`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-11-mcp-or-cli) |
| 12 | Playwright Test Agents setup: init-agents, planner, generator and healer | [`lecture-12-init-agents`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-12-init-agents) |
| 13 | Playwright Planner agent: from a requirement to a test plan | [`lecture-13-planner`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-13-planner) |
| 14 | Playwright Generator agent: turn a test plan into tests and review them | [`lecture-14-generator`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-14-generator) |
| 15 | Playwright Healer agent: repair broken tests with AI, step by step | [`lecture-15-healer`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-15-healer) |
| 16 | When self-healing tests hide a real bug: safe rules for the Playwright healer | [`lecture-16-real-bug`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-16-real-bug) |
| 17 | Teach AI agents your Playwright framework: page objects, fixtures and rules | [`lecture-17-framework-rules`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-17-framework-rules) |
| 18 | Full project with Playwright AI agents: test a feature from requirement to report | [`lecture-18-full-project`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-18-full-project) |
| 19 | Playwright MCP security: prompt injection, secrets and allowed origins | [`lecture-19-safety`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-19-safety) |
| 20 | Playwright AI agents in CI: GitHub Actions, review checklist and interview questions | [`lecture-20-github-actions`](https://github.com/Animesh66/playwright-ai-agents-tutorial/tree/lecture-20-github-actions) |
