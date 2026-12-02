# Upgrade a dependency and fix breaking changes

ML.ai plans the upgrade first, lists what breaks and how to roll back, waits for your approval, then applies it and proves the behaviour did not change.

[Try it in ML.ai](https://code.ml.ai/?prompt=Upgrade%20%7Bpackage%7D%20to%20the%20latest%20major%20version.%0A%0AUse%20%2Fplan%20first.%20List%20what%20the%20new%20version%20changes%20that%20affects%20this%20repo%20%28removed%20or%20renamed%20APIs%2C%20changed%20behaviour%29%2C%20the%20files%20each%20change%20touches%2C%20and%20the%20rollback%20command.%20Do%20not%20change%20anything%20until%20I%20approve%20the%20plan.%0AAfter%20I%20approve%3A%20apply%20the%20upgrade%20and%20fix%20what%20breaks.%20Keep%20user-facing%20behaviour%20the%20same%2C%20so%20error%20messages%20and%20result%20shapes%20do%20not%20change.%0ADone%20when%3A%20typecheck%2C%20lint%20and%20tests%20pass.%0AReport%3A%20the%20version%20before%20and%20after%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.) · [Copy the prompt](PROMPT.md) · [Open the starter](starter/)

Try it on the web, or copy the prompt and paste it into the [Mac, Windows or JetBrains app](https://ml.ai/download).

Last verified: 2026-11-30 in ML.ai Code.

## Prompt

```text
Upgrade {package} to the latest major version.

Use /plan first. List what the new version changes that affects this repo (removed or renamed APIs, changed behaviour), the files each change touches, and the rollback command. Do not change anything until I approve the plan.
After I approve: apply the upgrade and fix what breaks. Keep user-facing behaviour the same, so error messages and result shapes do not change.
Done when: typecheck, lint and tests pass.
Report: the version before and after, the files you changed, and each command you ran with its result.
```

Add a line to the plan request if you want a regression test: Add one test that pins each error message that could change.

## Try it on the starter

```bash
cd starter
npm install
npm test && npm run typecheck && npm run lint
```

Before: zod 3.25.76. 4 tests pass, typecheck and lint clean.

After the workflow: zod 4.6.7. 5 tests pass, typecheck and lint clean.

## Steps

1. **Name the package.** Press Try it in ML.ai above and replace {package} with the dependency you want, for example zod.
2. **Read the plan.** ML.ai lists removed or renamed APIs that touch your repo, the files involved and the rollback command. Nothing has changed yet.
3. **Approve or adjust.** Reply Approved, or change the plan, for example keep the old shorthand or pin a different version.
4. **Let it apply and fix.** ML.ai upgrades, fixes what breaks and keeps error messages and result shapes the same.
5. **Check the report.** It gives the version before and after, the files changed and each command with its result. Typecheck, lint and tests must all pass.

## What happened in our run

- Project: a small TypeScript validation module using zod, tested with vitest and linted with eslint.
- Plan first, no files changed: ML.ai listed the breaking changes that hit this repo. required_error and invalid_type_error were removed, z.record now needs an explicit key schema, and ZodError.errors became .issues. It named the files and gave a rollback command.
- After approval: zod went from 3.25.76 to 4.6.7. Changes landed in package.json, the lockfile, src/schemas.ts and schemas.test.ts.
- Behaviour check: the error messages were compared against real zod 3 output and match exactly. One test case was added for the invalid-type message, and no existing assertion was edited.
- Result: npm run typecheck exit 0, npm run lint exit 0, npm test 5 passed.

## Proof

| Result | Detail |
|---|---|
| 3.25.76 to 4.6.7 | zod major upgrade, pinned exactly. |
| 5 of 5 | tests pass, with typecheck and lint clean. |
| 0 | changes to user-facing error messages or result shapes. |

## Things that can trip you up

- **The plan step pauses on purpose.** ML.ai stops after the plan and waits. Reply Approved to continue. It will not edit files before that.
- **Say which major you want.** Latest is the default. For a specific version, write Upgrade {package} to version X.Y.Z instead.
- **Keep a way back.** In a git repo, commit first so the rollback is one command. Outside git, ask ML.ai to snapshot the files it will change.

## Other stacks

The prompt stays the same. Swap the commands.

- **npm packages.** Works as written for any package with a major release, for example eslint, vitest or typescript.
- **Python.** Replace typecheck, lint and tests with mypy, ruff and pytest.
- **Monorepo.** Add: only upgrade in packages/api and leave the other packages on the old version.

## Related workflows

- [Fix a failing test from a stack trace](../fix-a-failing-test-from-a-stack-trace/README.md)
- [Fix flaky CI tests](../fix-flaky-ci-tests/README.md)

## FAQs

**What does /plan do?**

It makes ML.ai write a plan and wait. No files change until you approve.

**Will behaviour change after the upgrade?**

The prompt says keep error messages and result shapes the same, and the report must show typecheck, lint and tests passing.

**How do I undo it?**

The plan includes a rollback command. In a git repo, a clean commit before you start makes it one step.

[Back to all workflows](../../README.md)
