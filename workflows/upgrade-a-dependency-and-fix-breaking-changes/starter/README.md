# Starter: Upgrade a dependency and fix breaking changes

A small TypeScript project for the [Upgrade a dependency and fix breaking changes](../README.md) workflow. It starts in a known state so you can run the workflow in minutes.

## Before the workflow

zod 3.25.76. 4 tests pass, typecheck and lint clean.

What is seeded: The code uses zod 3 APIs that zod 4 removed: `required_error`, `invalid_type_error`, single-argument `z.record` and `ZodError.errors`.

## After the workflow

zod 4.6.7. 5 tests pass, typecheck and lint clean.

## Run it

```bash
npm install
npm test && npm run typecheck && npm run lint
```

Do not fix it by hand. Open this folder in [ML.ai Code](https://code.ml.ai), paste the prompt from [PROMPT.md](../PROMPT.md) (or use the Try it in ML.ai link in the workflow README) and let ML.ai do it.

To start over, delete the folder and download it again.
