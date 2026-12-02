<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.jpg">
    <img src="assets/banner-light.jpg" alt="ML.ai workflows: tested prompts you can run in one click" width="100%">
  </picture>
</p>

<p align="center">
  <b>Tested prompts you can run in one click.</b><br>
  Every workflow comes with a starter project and the result of a real run.
</p>

<p align="center">
  <a href="https://ml.ai/workflows">Browse on ml.ai</a> &nbsp;·&nbsp;
  <a href="#workflows">Workflows</a> &nbsp;·&nbsp;
  <a href="ROADMAP.md">Roadmap</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a> &nbsp;·&nbsp;
  <a href="https://code.ml.ai">Open ML.ai</a>
</p>

---

## Run one in a minute

1. Pick a workflow below and press **Try it in ML.ai**.
2. [code.ml.ai](https://code.ml.ai) opens with the prompt already filled in. Replace the words in curly braces, such as `{test file}`, with your own.
3. Let ML.ai run. The prompt says what done looks like, so the report ends with commands and results you can check.

Prefer the desktop app? Copy the prompt into the [Mac, Windows or JetBrains app](https://ml.ai/download).

## Workflows

| Workflow | Starts as | Ends as | Run it |
|---|---|---|---|
| [Fix a failing test from a stack trace](workflows/fix-a-failing-test-from-a-stack-trace/README.md) | 1 failed, 2 passed. The failing test is `login returns 200`. | 3 passed, typecheck clean. | [Try it in ML.ai](https://code.ml.ai/?prompt=Fix%20the%20failing%20test%20in%20%7Btest%20file%7D.%20The%20stack%20trace%20is%20attached.%0A%0AGoal%3A%20make%20the%20failing%20test%20pass%20by%20fixing%20the%20real%20cause%20in%20the%20source%20code.%0AConstraints%3A%20do%20not%20edit%20any%20existing%20test%20and%20do%20not%20weaken%20or%20skip%20an%20assertion.%20Change%20as%20little%20code%20as%20you%20can.%0ABefore%20you%20change%20anything%3A%20tell%20me%20the%20cause%20in%20one%20sentence%2C%20with%20the%20file%20and%20line.%0ADone%20when%3A%20the%20full%20test%20suite%20passes%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.%0A%0A%40stack-trace.txt) |
| [Fix flaky CI tests](workflows/fix-flaky-ci-tests/README.md) | Fails on some runs. About 57% of runs fail on a laptop, 19 of 20 on ML.ai's machine. | 20 of 20 runs pass, typecheck clean. | [Try it in ML.ai](https://code.ml.ai/?prompt=Find%20tests%20that%20fail%20on%20some%20runs%20and%20pass%20on%20others%2C%20and%20fix%20the%20cause.%0A%0AGoal%3A%20make%20the%20flaky%20test%20reliable%20by%20fixing%20the%20cause%2C%20in%20the%20code%20or%20in%20the%20test%20setup.%0AFirst%3A%20run%20the%20full%20suite%2020%20times%20and%20list%20which%20tests%20fail%20and%20how%20often.%0AConstraints%3A%20no%20retries%2C%20no%20longer%20timeouts%2C%20no%20skipped%20or%20deleted%20tests%2C%20and%20do%20not%20loosen%20any%20assertion.%0ADone%20when%3A%2010%20full-suite%20reruns%20in%20a%20row%20pass%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%20with%20file%20and%20line%2C%20the%20failure%20count%20before%20and%20after%2C%20and%20the%20files%20you%20changed.) |
| [Upgrade a dependency and fix breaking changes](workflows/upgrade-a-dependency-and-fix-breaking-changes/README.md) | zod 3.25.76. 4 tests pass, typecheck and lint clean. | zod 4.6.7. 5 tests pass, typecheck and lint clean. | [Try it in ML.ai](https://code.ml.ai/?prompt=Upgrade%20%7Bpackage%7D%20to%20the%20latest%20major%20version.%0A%0AUse%20%2Fplan%20first.%20List%20what%20the%20new%20version%20changes%20that%20affects%20this%20repo%20%28removed%20or%20renamed%20APIs%2C%20changed%20behaviour%29%2C%20the%20files%20each%20change%20touches%2C%20and%20the%20rollback%20command.%20Do%20not%20change%20anything%20until%20I%20approve%20the%20plan.%0AAfter%20I%20approve%3A%20apply%20the%20upgrade%20and%20fix%20what%20breaks.%20Keep%20user-facing%20behaviour%20the%20same%2C%20so%20error%20messages%20and%20result%20shapes%20do%20not%20change.%0ADone%20when%3A%20typecheck%2C%20lint%20and%20tests%20pass.%0AReport%3A%20the%20version%20before%20and%20after%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.) |

Every row was run in ML.ai Code. Each workflow's README says what happened, line by line. You can also browse them as pages at [ml.ai/workflows](https://ml.ai/workflows).

## What every workflow gives you

- **A prompt that says what done looks like.** Goal, constraints, the check that must pass, and what the report must contain. Shortcuts that would hide the problem, such as retries or edited tests, are ruled out.
- **A starter project.** A small TypeScript project in a known state, so you can run the same prompt and compare your result with ours.
- **The real result.** Counts, versions and exit codes from an actual run, not estimates.
- **The things that tripped us up.** The gotchas we hit while running it, and what to change for other stacks.

## No project of your own?

Each workflow has a `starter/` folder. Download it, install, and use the same prompt:

```bash
cd workflows/fix-a-failing-test-from-a-stack-trace/starter
npm install
npm test
```

The workflow's README says what you should see before and after.

## What is in the repo

```text
workflows/<name>/
  README.md    the full write-up: prompt, steps, our run, proof, gotchas, FAQs
  PROMPT.md    the exact prompt and its Try it in ML.ai link
  starter/     a small TypeScript project to try it on
registry.json  every workflow with its prompt and Try it link, for sites and scripts
ROADMAP.md     what is planned next
scripts/       check-starters.sh
```

## Requirements

- An [ML.ai Code](https://code.ml.ai) account.
- Node.js to run the starter projects. They were tested on Node 22.

To confirm every starter still starts in the state its README describes:

```bash
bash scripts/check-starters.sh
```

## Contributing

Workflows are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The short version: run it for real in ML.ai Code, write down the real result, and ship a starter so anyone can repeat it. Looking for an idea? See the [roadmap](ROADMAP.md), or [suggest a workflow](https://github.com/mlai-official/workflow/issues/new?template=new-workflow.md).

Found a problem with a workflow? [Tell us](https://github.com/mlai-official/workflow/issues/new?template=workflow-problem.md).

## Security

See [SECURITY.md](SECURITY.md).

---

<p align="center">
  <a href="https://ml.ai">ml.ai</a> &nbsp;·&nbsp;
  <a href="https://ml.ai/use-cases">Use cases</a> &nbsp;·&nbsp;
  <a href="https://ml.ai/docs">Docs</a> &nbsp;·&nbsp;
  <a href="https://ml.ai/blog">Blog</a>
</p>
