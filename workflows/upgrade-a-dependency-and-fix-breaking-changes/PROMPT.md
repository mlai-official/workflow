# Prompt: Upgrade a dependency and fix breaking changes

Copy this into ML.ai Code. The words in curly braces are for you to replace.

```text
Upgrade {package} to the latest major version.

Use /plan first. List what the new version changes that affects this repo (removed or renamed APIs, changed behaviour), the files each change touches, and the rollback command. Do not change anything until I approve the plan.
After I approve: apply the upgrade and fix what breaks. Keep user-facing behaviour the same, so error messages and result shapes do not change.
Done when: typecheck, lint and tests pass.
Report: the version before and after, the files you changed, and each command you ran with its result.
```

[Open it in ML.ai](https://code.ml.ai/?prompt=Upgrade%20%7Bpackage%7D%20to%20the%20latest%20major%20version.%0A%0AUse%20%2Fplan%20first.%20List%20what%20the%20new%20version%20changes%20that%20affects%20this%20repo%20%28removed%20or%20renamed%20APIs%2C%20changed%20behaviour%29%2C%20the%20files%20each%20change%20touches%2C%20and%20the%20rollback%20command.%20Do%20not%20change%20anything%20until%20I%20approve%20the%20plan.%0AAfter%20I%20approve%3A%20apply%20the%20upgrade%20and%20fix%20what%20breaks.%20Keep%20user-facing%20behaviour%20the%20same%2C%20so%20error%20messages%20and%20result%20shapes%20do%20not%20change.%0ADone%20when%3A%20typecheck%2C%20lint%20and%20tests%20pass.%0AReport%3A%20the%20version%20before%20and%20after%2C%20the%20files%20you%20changed%2C%20and%20each%20command%20you%20ran%20with%20its%20result.)

## Optional tip

Add a line to the plan request if you want a regression test: Add one test that pins each error message that could change.
