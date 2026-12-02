# Roadmap

The workflows we plan to publish next. A workflow joins the [list in the README](README.md) only after it has been run for real in ML.ai Code and the result is written down, so everything below is **planned**, not done.

## How these were chosen

From the jobs ML.ai already documents as use cases (build, debug, plan, understand code, refactor, test, review, upgrade, fix security findings, modernize), and from the everyday tasks that coding-agent guides cover most: exploring a codebase, fixing bugs, refactoring, writing tests, pull requests and documentation. The order is a judgement, not search-volume data, and it will change as we see what people run.

## Next up

| # | Workflow | The job | Done looks like | ML.ai use case |
|---|---|---|---|---|
| 1 | Write tests for code that has none | Add tests for functions nothing covers yet | New tests pass and cover the listed functions, and no source file changed | [Testing](https://ml.ai/use-cases/testing) |
| 2 | Review a pull request before you merge | Read a diff and report what could go wrong | Findings listed by file and line, ranked, with no code changed | [Code review](https://ml.ai/use-cases/code-review) |
| 3 | Fix a security finding from an audit or Dependabot alert | Close an `npm audit` or Dependabot alert safely | The alert is gone, tests pass, behaviour is unchanged | [Security fixes](https://ml.ai/use-cases/security-fixes) |
| 4 | Understand a new codebase in an afternoon | Map an unfamiliar repo before touching it | A written map of structure, entry points and data flow, with file references | [Codebase understanding](https://ml.ai/use-cases/codebase-understanding) |
| 5 | Fix a failing CI run from its log | Turn a red pipeline into a green one | The cause named from the log, a fix, and the job's commands passing locally | [Debug](https://ml.ai/use-cases/debug) |

## Later

| # | Workflow | The job | ML.ai use case |
|---|---|---|---|
| 6 | Migrate JavaScript to TypeScript one folder at a time | Add types without a big-bang rewrite | [Legacy modernization](https://ml.ai/use-cases/legacy-modernization) |
| 7 | Refactor a long function with tests as the safety net | Change the shape, keep the behaviour | [Refactoring](https://ml.ai/use-cases/refactoring) |
| 8 | Plan a feature before writing any code | Agree the plan, then build | [Planning](https://ml.ai/use-cases/planning) |
| 9 | Write or update docs from the code | Keep a README or API doc true to the source | [Build](https://ml.ai/use-cases/build) |
| 10 | Find out why an endpoint is slow | Measure first, then fix the real cause | [Debug](https://ml.ai/use-cases/debug) |
| 11 | Upgrade the Node.js or Python version | Move runtime versions with tests as the check | [Dependency upgrades](https://ml.ai/use-cases/dependency-upgrades) |

## Published

See the [table in the README](README.md#workflows):

- Fix a failing test from a stack trace
- Fix flaky CI tests
- Upgrade a dependency and fix breaking changes

## Suggest or take one

- Want a workflow that is not here? [Open an issue](https://github.com/mlai-official/workflow/issues/new?template=new-workflow.md).
- Want to write one from this list? Read [CONTRIBUTING.md](CONTRIBUTING.md), then say so in an issue so two people do not run the same one.
