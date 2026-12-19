---
name: test-design
description: "Choose cases for unclear coverage, weak assertions or a hard-to-reproduce failure."
whenToUse: "A change needs new or updated coverage, a failure is not reproducible, or existing tests assert too little or too much."
---

# Test design

Start from behavior and failure modes, not from file structure or coverage percentage. For a design-only request, propose cases and stop without editing. Add or change tests only within an implementation request.

## Admit or reject

A new or materially changed test is retained only when it identifies:

1. an observable contract or invariant;
2. a plausible failure it can detect;
3. a gap not already covered by an existing test, type, schema, or deterministic check;
4. the cheapest faithful layer;
5. an oracle independent from the implementation under test; and
6. red-before-green, a controlled focused mutation, or equivalent defect-sensitivity evidence when practical.

`No new test` is an acceptable professional outcome for behavior-neutral changes or behavior already proved by the suite. Coverage, assertion count, and test count are diagnostic signals, not acceptance goals.

## Procedure

1. State the behavior under test and the acceptance criterion it supports. Read the relevant code, existing tests, `docs/QUALITY.md`, and the nearest project contract.
2. List the failure modes that matter: invalid input, boundary values, state transitions, permissions, cancellation, concurrency, retries, persistence, compatibility, and error propagation.
3. Choose the lowest-cost test layer that can detect each failure: unit, integration, contract, end-to-end, or manual runtime.
4. For each proposed test, name the incorrect implementation it would catch. If it would pass against a plausible wrong implementation, the assertion is too weak.
5. Add the minimum set of cases that covers distinct failure modes. Do not duplicate the same assertion at several layers.
6. Use real dependencies where the behavior depends on them. Mock only what is slow, nondeterministic, external, or unsafe, and verify the interaction that matters.
7. Prefer observable outcomes: returned values, persisted state, emitted events, HTTP responses, files, logs, exit codes, and UI state. Avoid asserting private implementation details.
8. Make the test deterministic. Control time, randomness, ordering, concurrency, and environment. Set explicit timeouts rather than relying on a global default when the operation can hang.
9. Include at least one negative control for a changed acceptance rule: a case that must fail when the rule is violated.
10. When implementing tests, confirm the intended failure against the old behavior where practical. Use an isolated copy for any temporary mutation. Never leave the source modified.

## Test quality rules

- One behavior per test. A test name should describe the expected outcome, not the method called.
- Assertions must distinguish the intended behavior from the bug. A test that only checks "no exception" or a non-null value rarely does.
- Do not add a test that restates an implementation detail and breaks on a harmless refactor.
- Do not add excessive setup or broad mocks that hide the integration boundary being changed.
- Do not fix a failing test by weakening its assertion unless the original assertion was demonstrably wrong.
- Keep fixtures small and local. Do not share mutable global state between tests.
- If a failure cannot be reproduced deterministically, report it as a limitation instead of writing a flaky test and calling it evidence.

## When the suite can pass for the wrong reason

Trace one assertion to the normal entry point and the observable state it reads. For a denied operation, check the protected record, queued work or file as applicable. For a retried operation, check the final effect count. Inspect filter selection, skipped cases, mocks and fixture changes together with the production diff. Compare a regression case on the unchanged base and candidate when safe. Record a missing baseline explicitly.

## Changes that span components or milestones

- Choose a known input and an independently expected final value and effect count. Pair a producer check with a consumer readback. Include versions that can coexist and a delayed, repeated or interrupted operation when relevant. Make a missing field or duplicate observable even when the response succeeds.
- For a boundary rule, locate the project's dependency check, contract test or linter. Name a violation and the failure it causes. Where authorized, confirm the check catches it in a disposable copy. If enforcement is absent, propose a focused test at the owning boundary.
- Keep a case for the earlier journey as the next feature lands. Exercise their overlap, such as replaying old records through a new reader. For UI work, separate the observable interaction from visual comparisons.

## High-risk coverage

For security, data, migration, authorization, payment, or destructive-operation changes, require:

- an unauthorized or denied path;
- a boundary or malformed-input path;
- a failure/rollback path that proves state is not left inconsistent;
- a regression test for the specific bug or contract, where one exists.

## Run and report

Run the exact new or extended test first through a real command, then run the affected lane from `verify`. Do not change production behavior unless the request explicitly includes the fix; report a newly exposed defect instead.

```text
Behavior:
Failure modes covered:
Tests added/changed:
Layer and why:
Negative control:
Commands run and results:
Gaps or unproven risks:
```
