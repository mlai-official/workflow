# Prompt: Fix flaky CI tests

Copy this into ML.ai Code. The words in curly braces are for you to replace.

```text
Find tests that fail on some runs and pass on others, and fix the cause.

Goal: make the flaky test reliable by fixing the cause, in the code or in the test setup.
First: run the full suite 20 times and list which tests fail and how often.
Constraints: no retries, no longer timeouts, no skipped or deleted tests, and do not loosen any assertion.
Done when: 10 full-suite reruns in a row pass and typecheck is clean.
Report: the cause with file and line, the failure count before and after, and the files you changed.
```

[Open it in ML.ai](https://code.ml.ai/?prompt=Find%20tests%20that%20fail%20on%20some%20runs%20and%20pass%20on%20others%2C%20and%20fix%20the%20cause.%0A%0AGoal%3A%20make%20the%20flaky%20test%20reliable%20by%20fixing%20the%20cause%2C%20in%20the%20code%20or%20in%20the%20test%20setup.%0AFirst%3A%20run%20the%20full%20suite%2020%20times%20and%20list%20which%20tests%20fail%20and%20how%20often.%0AConstraints%3A%20no%20retries%2C%20no%20longer%20timeouts%2C%20no%20skipped%20or%20deleted%20tests%2C%20and%20do%20not%20loosen%20any%20assertion.%0ADone%20when%3A%2010%20full-suite%20reruns%20in%20a%20row%20pass%20and%20typecheck%20is%20clean.%0AReport%3A%20the%20cause%20with%20file%20and%20line%2C%20the%20failure%20count%20before%20and%20after%2C%20and%20the%20files%20you%20changed.)

## Optional tip

If your suite takes more than a minute, change the first line to run only the folder you suspect, then widen it for the final check.
