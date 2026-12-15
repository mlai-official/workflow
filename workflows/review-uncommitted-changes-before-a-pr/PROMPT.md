# Prompt: Review uncommitted changes before a PR

Copy this into ML.ai Code.

```text
Goal: Run /review deep on the uncommitted changes in {folder}, as if they were about to go into a pull request.
Constraints: Review only, do not edit any file. Use git diff to see the changes. You may run npm ci, the tests and the typecheck to check your findings.
Done when: every bug, missing test and risky change names a file and line, and you showed how you confirmed it.
Report: three lists (bugs, missing tests, risky changes), most serious first, then whether you would merge it.
```

[Open it in ML.ai](https://code.ml.ai/?prompt=Goal%3A%20Run%20%2Freview%20deep%20on%20the%20uncommitted%20changes%20in%20%7Bfolder%7D%2C%20as%20if%20they%20were%20about%20to%20go%20into%20a%20pull%20request.%0AConstraints%3A%20Review%20only%2C%20do%20not%20edit%20any%20file.%20Use%20git%20diff%20to%20see%20the%20changes.%20You%20may%20run%20npm%20ci%2C%20the%20tests%20and%20the%20typecheck%20to%20check%20your%20findings.%0ADone%20when%3A%20every%20bug%2C%20missing%20test%20and%20risky%20change%20names%20a%20file%20and%20line%2C%20and%20you%20showed%20how%20you%20confirmed%20it.%0AReport%3A%20three%20lists%20%28bugs%2C%20missing%20tests%2C%20risky%20changes%29%2C%20most%20serious%20first%2C%20then%20whether%20you%20would%20merge%20it.)

## Optional tip

If the diff is large, add a first line naming the folder to review, then run the workflow again for the rest.
