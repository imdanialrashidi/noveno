---
name: verify
description: "Check behavior, integration, user experience or performance on a candidate without editing."
whenToUse: "A change is ready for validation, the user asks whether it works, or delivery evidence needs checking."
---

# Verify

Verification is execution plus evidence. A plausible explanation is not a passed check.

## Establish what would count

1. Map criteria and required checks to real entry points and observable outcomes. Separate optional diagnostics up front.
2. Find commands in trusted instructions, manifests, task runners and CI. Inspect changed hooks and scripts first. Label any safe fallback observation as ad hoc and state its scope.
3. Identify the revision and local diff, including staged, unstaged and relevant new files.

## Discover the real commands

Read the closest `AGENTS.md`, README, contributor guide, CI workflow, task runner, and manifests. Use the commands those files define. Do not assume a language, package manager, framework, or test layout from another project.

This repository's canonical commands are documented in `AGENTS.md` and `docs/QUALITY.md`. In particular:

- the full gate is `bash scripts/verify.sh`;
- the project doc/branding/env check is `bash scripts/project-verify.sh`;
- the test suite is `npm test` (or a focused `node --test tests/<file>.test.mjs`);
- type/content validation is `npm run check`;
- the production build is `npm run build`;
- formatting is `npm run format:check`.

Run the build before structural tests when the evidence depends on fresh `dist/` output. A bare `npm test` on a clean checkout is not equivalent to the full gate.

If the repository defines no verification command for a surface, report that and state what you inspected. Do not invent a command and present it as the project's standard.

## Reconcile earlier results

Reuse evidence only when the candidate, command, selected cases, inputs and environment still match. Recheck affected results after edits to code, fixtures, filters, dependencies, configuration or integration state. When uncertain, rerun or report the gap. Honor fresh runs requested by the user or required by policy, including final CI.

## Select checks by consequence

- Local change: exercise the changed behavior through its normal caller. For a regression, show the case distinguishes the old and corrected behavior in an isolated baseline when practical.
- Shared interface: run the relevant dependency rules and contract tests. For migrations, check restart, compatibility and recovery on disposable data.
- Security boundary: exercise a permitted case and a denied case using synthetic identities. Check resulting data or side effects as well as the return status. Cite project-required scan results when applicable, including findings and their disposition.
- Distributed build: run the project's packaging or installation smoke check on the actual candidate where possible. Identify the artifact digest and the builder or provenance verification required by the project.

Project lanes and risk tiers:

- **Affected:** the exact new test first, then the nearest existing tests for the changed behavior.
- **Feature:** the affected checks plus the project contract and a fresh build when the change is behavioral or user-facing.
- **Full:** `bash scripts/verify.sh` for broad, architectural, workflow, release, or high-risk changes.
- **Negative paths:** invalid input, denial, cancellation, timeout, empty state, permission failure, and skipped or filtered cases.
- **Manual/runtime:** start the application and observe the user flow, inspect logs or output. Mark it unproven if you did not actually do it.
- **Browser-dependent:** use a browser capability only when the runtime provides one; a screenshot or source inspection alone does not prove interaction behavior.

Set the tier from actual scope and impact, not from author confidence:

- **Low:** docs/copy-only, internal comments, or a flag-gated additive change with no behavior change to existing paths. Lane: affected only; keep it lightweight.
- **Medium:** ordinary behavioral, cross-module, or architectural change. Lane: affected + feature; `/review` when non-trivial, user-facing, or production-bug work.
- **High:** security or auth/access, money, secrets/privacy, uploads/callbacks, schema/migration/deletion, public API, concurrency, infra/CI/CD, release workflow, or workflow policy. Lane: affected + feature + full gate (`bash scripts/verify.sh`), `/review` with a fresh-context `subagent` when available, and a named human owner. Agent approval never counts as human approval.

An unmatched file with no adjacent test or validator is treated conservatively: run the feature lane, or the full gate when the change is load-bearing.

### Integration

Follow one identifiable synthetic input through the real caller and each affected consumer. Exercise supported combinations of old and new readers and writers. For asynchronous effects, use the agreed completion window, inspect the destination value and count, then check replay or restart where relevant. A successful response proves only that step. Missing an expected effect after the deadline is a failure when the destination was observed. Missing access blocks that observation. Recheck earlier outcomes alongside the newest one.

### User experience

Run the journey on the actual interface with representative data. Record device or viewport, state, steps and redacted evidence. Rate these dimensions independently against the brief, with an observation and status for each applicable criterion.

- Visual design — hierarchy, legibility, spacing, density, clipping and consistency at narrow and wide sizes. Include long text and mixed-direction or RTL content for supported locales. Label taste judgments as such.
- Interaction — completion, feedback, focus order, keyboard and touch access, loading, empty, denial, errors and recovery without lost work. Check motion and reduced motion where applicable. Reload or revisit to confirm the final outcome.

A screenshot can support appearance. Exercise controls to establish behavior. Report unavailable devices or browsers as gaps.

### Performance

Define the workload, data size, agreed budget and stopping condition first. Compare an identified baseline and candidate with the same environment, input distribution, concurrency, cache state and units. Separate warm-up, repeat runs and report sample count, variation, errors and throughput. Include tail latency when sample size supports it and a relevant resource or cost per successful operation. Check correctness under load. Distinguish a measured budget failure from an unproven speedup when the baseline is missing or noise hides the difference. Limit conclusions to the observed range.

## Execute and decide

Record the command or observation, directory, revision, exit code if applicable and redacted result. Confirm the intended cases ran. Filtered, skipped, cancelled or unmatched cases are unexecuted even in a passing suite. Preserve original failures and investigate inconsistent retries.

When a prerequisite is missing, mark dependent checks blocked and continue independent checks. Keep verification read-only. For verification alone, return the verdict and stop. Return to `build` for repairs only within an existing implementation request. Do not modify source code while acting as the verifier.

| Check status | Evidence                                               |
| ------------ | ------------------------------------------------------ |
| passed       | Executed and observed the expected outcome             |
| failed       | Executed and observed a failure                        |
| blocked      | A named prerequisite or permission prevented execution |
| unproven     | Only inspection or inference supports the claim        |
| unexecuted   | Available or planned case did not run                  |

Use **fail** if an agreed criterion or required check failed. Otherwise use **incomplete** if any required evidence is blocked, unproven, unexecuted or uncovered. Use **pass** only when all required evidence is current and successful. Report optional failures separately and reconsider their relevance if they reveal a defect. An accepted business risk does not change a check result.

## Map evidence to acceptance

For each acceptance criterion, cite the check that covers it. If no check covers a criterion, say so. Distinguish a regression test that actually exercises the behavior from a test that merely imports the module.

## Handoff

For a small change, one sentence can identify the evidence and outcome. For a larger change, use the project's existing PR or delivery record.

| Criterion or required check | Revision and command/cwd     | Exit or observation | Status and evidence                               |
| --------------------------- | ---------------------------- | ------------------- | ------------------------------------------------- |
| <observable outcome>        | <tested candidate and check> | <result>            | <status and redacted excerpt or trusted run link> |

Finish with the verification verdict, failed or missing evidence, and the smallest action that would resolve it. State review status separately. Deployment requires its own authorization.
