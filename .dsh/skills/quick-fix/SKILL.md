---
name: quick-fix
description: "Fix a clear, local, low-risk defect. Exclude changes to permissions, data and public contracts."
whenToUse: "The task is narrow, the cause is easy to locate, acceptance is obvious, and the change has no security, data, API, or architecture impact."
---

# Quick fix

Check impact before editing. Route changes to security, data, public contracts, concurrency, dependencies or delivery infrastructure to `build` as high risk, even for one line.

## Procedure

1. Check the applicable instructions down to the target directory and the owning contract. Confirm the expected behavior and trace the caller.
2. Reproduce an unclear failure. Use `build` for deeper investigation, `spec` only for a decision changing scope or acceptance.
3. Make the smallest requested correction. Add a test if it would detect the defect. Preserve unrelated work.
4. Run the narrowest project check through the caller. Confirm the intended case actually ran. Honor other mandatory checks and record the command, working directory, exit code and meaningful output. Do not run broad suites or the full gate unless project policy requires it.
5. Inspect the final diff and run `git diff --check`. Remove accidental edits, debug output and unrelated formatting. Report the change, check result and gaps.
6. Solo default: leave the proven change in the working tree. Team delivery only on request: follow `docs/GIT_POLICY.md` and finish the scoped PR handoff through `scripts/deliver-pr.mjs`; delivery alone adds no broad gate or reviewer.

## Guardrails

- Avoid unrelated refactors and broad renames. Never weaken or skip a failing test.
- Do not add dependencies, change public interfaces, or perform broad renames as part of a quick fix.
- If the fix expands beyond the original scope, switch to `build` and state why.
- Report a missing tool as blocked and a skipped case as unexecuted. Missing required evidence leaves the fix incomplete.

## Completion report

```text
Change: <what changed and where>
Checks: <command> (cwd, exit code) — <result>
Gaps: <missing evidence or "none">
```
