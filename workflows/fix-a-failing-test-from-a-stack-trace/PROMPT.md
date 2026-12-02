# Prompt: Fix a failing test from a stack trace

Copy this into ML.ai Code. The words in curly braces are for you to replace.

```text
Fix the failing test in {test file}. The stack trace is attached.

Goal: make the failing test pass by fixing the real cause in the source code.
Constraints: do not edit any existing test and do not weaken or skip an assertion. Change as little code as you can.
Before you change anything: tell me the cause in one sentence, with the file and line.
Done when: the full test suite passes and typecheck is clean.
Report: the cause, the files you changed, and each command you ran with its result.

@stack-trace.txt
```

[Open it in ML.ai](https://code.ml.ai/?prompt=Fix%20the%20failing%20test%20in%20%7Btest%20file%7D.%20The%20stack%20trace%20is%20attached.%0A%0AGoal%3A%20make%20the%20failing%20test%20pass%20by%20fixing%20the%20real%20cause%20in%20the%20source%20code.%0AConstraints%3A%20do%20not%20edit%20any%20existing%20test%20and%20do%20not%20weaken%20or%20skip%20an%20assertion.%20Change%20as%20little%20code%20as%20you%20can.%0ABefore%20you%20change%20anything%3A%20tell%20me%20the%20cause%20in%20one%20sentence%2C%20with%20the%20file%20and%20line.%0ADone%20when%3A%20the%20full%20test%20suite%20passes%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.%0A%0A%40stack-trace.txt)

## Optional tip

Want a regression test too? Add this line before Done when: Add one new test file that fails without the fix.
