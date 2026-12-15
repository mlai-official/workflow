<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.jpg">
    <img src="assets/banner-light.jpg" alt="ML.ai workflows: tested prompts you can run in one click" width="100%">
  </picture>
</p>

<p align="center">
  Prompts for ML.ai Code that we ran for real, each with a small project to try it on and the result we got.
</p>

<p align="center">
  <a href="https://ml.ai/workflows">Browse on ml.ai</a> &nbsp;·&nbsp;
  <a href="#workflows">Workflows</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a> &nbsp;·&nbsp;
  <a href="https://code.ml.ai">Open ML.ai</a>
</p>

---

## Run a workflow

1. Pick a workflow below and press **Try it in ML.ai**.
2. [code.ml.ai](https://code.ml.ai) opens with the prompt filled in. Replace anything in curly braces, like `{test file}`, with your own.
3. ML.ai runs it. Each prompt says what done looks like, so the report ends with commands and results you can check.

To use the desktop app instead, paste the prompt into the [Mac, Windows or JetBrains app](https://ml.ai/download).

## Workflows

| Workflow | Starts as | Ends as | Run it |
|---|---|---|---|
| [Fix a failing test from a stack trace](workflows/fix-a-failing-test-from-a-stack-trace/README.md) | 1 failed, 2 passed. The failing test is `login returns 200`. | 3 passed, typecheck clean. | [Try it in ML.ai](https://code.ml.ai/?prompt=Fix%20the%20failing%20test%20in%20%7Btest%20file%7D.%20The%20stack%20trace%20is%20attached.%0A%0AGoal%3A%20make%20the%20failing%20test%20pass%20by%20fixing%20the%20real%20cause%20in%20the%20source%20code.%0AConstraints%3A%20do%20not%20edit%20any%20existing%20test%20and%20do%20not%20weaken%20or%20skip%20an%20assertion.%20Change%20as%20little%20code%20as%20you%20can.%0ABefore%20you%20change%20anything%3A%20tell%20me%20the%20cause%20in%20one%20sentence%2C%20with%20the%20file%20and%20line.%0ADone%20when%3A%20the%20full%20test%20suite%20passes%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.%0A%0A%40stack-trace.txt) |
| [Fix flaky CI tests](workflows/fix-flaky-ci-tests/README.md) | Fails on some runs. About 57% of runs fail on a laptop, 19 of 20 on ML.ai's machine. | 20 of 20 runs pass, typecheck clean. | [Try it in ML.ai](https://code.ml.ai/?prompt=Find%20tests%20that%20fail%20on%20some%20runs%20and%20pass%20on%20others%2C%20and%20fix%20the%20cause.%0A%0AGoal%3A%20make%20the%20flaky%20test%20reliable%20by%20fixing%20the%20cause%2C%20in%20the%20code%20or%20in%20the%20test%20setup.%0AFirst%3A%20run%20the%20full%20suite%2020%20times%20and%20list%20which%20tests%20fail%20and%20how%20often.%0AConstraints%3A%20no%20retries%2C%20no%20longer%20timeouts%2C%20no%20skipped%20or%20deleted%20tests%2C%20and%20do%20not%20loosen%20any%20assertion.%0ADone%20when%3A%2010%20full-suite%20reruns%20in%20a%20row%20pass%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%20with%20file%20and%20line%2C%20the%20failure%20count%20before%20and%20after%2C%20and%20the%20files%20you%20changed.) |
| [Upgrade a dependency and fix breaking changes](workflows/upgrade-a-dependency-and-fix-breaking-changes/README.md) | zod 3.25.76. 4 tests pass, typecheck and lint clean. | zod 4.6.7. 5 tests pass, typecheck and lint clean. | [Try it in ML.ai](https://code.ml.ai/?prompt=Upgrade%20%7Bpackage%7D%20to%20the%20latest%20major%20version.%0A%0AUse%20%2Fplan%20first.%20List%20what%20the%20new%20version%20changes%20that%20affects%20this%20repo%20%28removed%20or%20renamed%20APIs%2C%20changed%20behaviour%29%2C%20the%20files%20each%20change%20touches%2C%20and%20the%20rollback%20command.%20Do%20not%20change%20anything%20until%20I%20approve%20the%20plan.%0AAfter%20I%20approve%3A%20apply%20the%20upgrade%20and%20fix%20what%20breaks.%20Keep%20user-facing%20behaviour%20the%20same%2C%20so%20error%20messages%20and%20result%20shapes%20do%20not%20change.%0ADone%20when%3A%20typecheck%2C%20lint%20and%20tests%20pass.%0AReport%3A%20the%20version%20before%20and%20after%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.) |
| [Review uncommitted changes before a PR](workflows/review-uncommitted-changes-before-a-pr/README.md) | 3 tests pass. The diff has a new page function and a loosened check. | 5 bugs found with file and line. Verdict: do not merge. | [Try it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Freview%20deep%20on%20the%20uncommitted%20changes%20in%20%7Bfolder%7D%2C%20as%20if%20they%20were%20about%20to%20go%20into%20a%20pull%20request.%0AConstraints%3A%20Review%20only%2C%20do%20not%20edit%20any%20file.%20Use%20git%20diff%20to%20see%20the%20changes.%20You%20may%20run%20npm%20ci%2C%20the%20tests%20and%20the%20typecheck%20to%20check%20your%20findings.%0ADone%20when%3A%20every%20bug%2C%20missing%20test%20and%20risky%20change%20names%20a%20file%20and%20line%2C%20and%20you%20showed%20how%20you%20confirmed%20it.%0AReport%3A%20three%20lists%20%28bugs%2C%20missing%20tests%2C%20risky%20changes%29%2C%20most%20serious%20first%2C%20then%20whether%20you%20would%20merge%20it.) |
| [Run a security scan on the whole repository](workflows/run-a-security-scan-on-the-whole-repository/README.md) | 4 tests pass. 4 security problems are in the code. | 13 findings, 1 critical and 3 high. 0 files edited. | [Try it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Fsecurity-review%20on%20the%20whole%20%7Brepository%7D%20repository.%0AConstraints%3A%20Report%20only.%20Do%20not%20edit%20source%20files.%20Installing%20dependencies%20with%20npm%20ci%20is%20fine.%0ADone%20when%3A%20every%20finding%20names%20a%20file%2C%20a%20line%2C%20a%20severity%20and%20a%20fix%2C%20and%20you%20confirmed%20it%20by%20reading%20the%20code.%0AReport%3A%20findings%20sorted%20by%20severity%2C%20then%20anything%20you%20checked%20and%20found%20safe.) |
| [Write AGENTS.md for a new repository](workflows/write-agents-md-for-a-new-repository/README.md) | No AGENTS.md. The checker script exits 1. | AGENTS.md written. Its 5 runnable commands all exit 0. | [Try it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Finit%20in%20the%20%7Bfolder%7D%20folder%20and%20write%20AGENTS.md%20for%20this%20repository.%0AConstraints%3A%20Only%20list%20build%2C%20test%20and%20lint%20commands%20that%20exist%20in%20package.json.%20Include%20the%20folder%20layout.%20Install%20dependencies%20with%20npm%20ci%20if%20you%20need%20them.%0ADone%20when%3A%20every%20command%20written%20in%20AGENTS.md%20has%20been%20run%20and%20exits%200.%0AReport%3A%20the%20exit%20code%20for%20each%20command%20and%20any%20command%20you%20had%20to%20correct.) |

We ran each of these in ML.ai Code. The README in each folder has the full run. You can also read them as pages at [ml.ai/workflows](https://ml.ai/workflows).

## Use the starter project

Each workflow has a `starter/` folder with a small project that starts in a known state. Install it and run the same prompt:

```bash
cd workflows/fix-a-failing-test-from-a-stack-trace/starter
npm install
npm test
```

The workflow's README says what you should see before and after.

## What is in the repo

```text
workflows/<name>/
  README.md    the write-up: prompt, steps, our run, gotchas, FAQs
  PROMPT.md    the exact prompt and its Try it link
  starter/     a small TypeScript project to run it on
registry.json  every workflow with its prompt and Try it link, for sites and scripts
scripts/       check-starters.sh
```

## Requirements

- An [ML.ai Code](https://code.ml.ai) account.
- Node.js to run the starter projects. They were tested on Node 22.

To check that each starter still starts in the state its README describes:

```bash
bash scripts/check-starters.sh
```

## Contributing

To add a workflow, read [CONTRIBUTING.md](CONTRIBUTING.md). In short: run it in ML.ai Code, write down what happened, and include a starter project so others can repeat it.

Have an idea you have not run yet? [Suggest a workflow](https://github.com/mlai-official/workflow/issues/new?template=new-workflow.md). Did one of ours not work for you? [Report it](https://github.com/mlai-official/workflow/issues/new?template=workflow-problem.md).

## Security

See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). Copy the prompts and starter projects into your own work.

---

<p align="center">
  <a href="https://ml.ai">ml.ai</a> &nbsp;·&nbsp;
  <a href="https://ml.ai/use-cases">Use cases</a> &nbsp;·&nbsp;
  <a href="https://ml.ai/docs">Docs</a> &nbsp;·&nbsp;
  <a href="https://ml.ai/blog">Blog</a>
</p>
