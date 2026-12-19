---
name: review
description: "Inspect a diff for concrete defects without editing. Include the failing scenario and evidence."
whenToUse: "A change is ready for review, a diff must be assessed before completion, or an existing change is being reviewed without modification."
---

# Review

Review finds defects. It is not a style pass, a summary of the diff, or an approval ceremony.

## Establish the review scope

1. Read the actual diff and enough surrounding code to understand the change. Do not review from the commit message, a summary, or the file names alone.
2. Re-establish the base and head. If the base moved or a merge occurred, read the affected range again.
3. Read the acceptance criteria, the closest `AGENTS.md`, `docs/QUALITY.md` (this repository's quality and review policy), and the project documents that own the changed behavior. Judge the diff against those requirements, not against memory.
4. Include staged, unstaged and relevant new files for working-tree reviews. Inspect changes that influence the evidence itself (test filters, mocks, CI jobs, instruction files, dependency hooks). Check that the evidence belongs to this revision and covers the real entry point.
5. Note pre-existing defects separately. Do not attribute them to the author.

Keep review read-only. For a standalone review, report findings and the verdict, then stop. A finding never expands edit scope. Do not modify code during the review phase. If you find a defect, report it; fixes belong to `build`.

## What to look for

Prioritize, in this order:

1. Security, authorization, secret exposure, injection, and unsafe defaults.
2. Data loss, corruption, migration failures, and irreversible operations.
3. Correctness bugs and regressions in changed or adjacent behavior.
4. Broken contracts: API shape, schema, error semantics, lifecycle, cancellation, concurrency, and compatibility.
5. Missing or misleading verification for a risky path.
6. Explicit project-standard violations that have a material consequence.

Do not report formatting preferences, naming taste, or speculative refactors unless an explicit repository rule requires it or the issue causes a real defect.

## Changes across boundaries

Trace a changed rule through a second caller or writer. Look for an import that bypasses enforcement, diverging copies of an invariant, stale generated clients and omitted consumers. Use an actual sequence, such as an old client retrying during rollout, to demonstrate the consequence. Check the project's architecture tests and whether earlier milestones still work in combination. A metric, a repeated line or a preferred architecture alone cannot establish a defect.

For experience changes, tie findings to the agreed journey, state and viewport. Separate visual judgments from reproduced failures. Flag claims that exceed what the observed interaction or workload supports.

## Finding standard

A finding is admissible only when all of these are present:

- **Location** — file and line or the tightest relevant range.
- **Failure scenario** — concrete inputs, state, or sequence that triggers the problem.
- **Impact** — what breaks, for whom, and how severely.
- **Severity** — `blocker` for security, data loss, or broken core behavior; `major` for a likely user-visible regression or contract violation; `minor` for a real but low-impact defect.
- **Fix** — the smallest actionable correction, not a demand to redesign the system.
- **Evidence** — the code path, test result, or reproduction that supports the claim.

If you cannot state a realistic failure scenario, do not post the finding. "This might be a problem" and "consider improving" are not review findings.

```text
[severity] path/to/file:line — short title
Scenario: <concrete trigger>
Impact: <observable consequence>
Fix: <smallest correction>
Evidence: <code path, test, or reproduction>
Confidence: high | medium
Pre-existing: yes | no
```

## Keep the signal high

- Deduplicate findings that share one cause. Report the cause once and note every affected location.
- Do not repeat a finding that was already fixed or already reported in the current review cycle.
- Do not invent requirements. A preference is not a contract violation.
- Prefer one substantiated blocker over a long list of weak observations.
- If the change is clean, say so and state what you checked. Do not manufacture findings to appear thorough.

## Independent review and validation

Follow required review policy. For high risk, seek independent review where available. For optional review, delegate only a specific risk that benefits from another perspective. Use a fresh DSH `subagent` for independence. A history-seeded `subagent_fork` counts as assisted self-review. Give the child:

- the repository path, base/head and any uncommitted or new files included in this review;
- the acceptance criteria and relevant project documents;
- the instruction to inspect the diff and read code without editing;
- the finding schema above and the instruction not to report style-only issues.

A fresh child does not see this conversation. Provide all necessary context in the prompt. The start is asynchronous; do not poll it, and collect the completion notice when it settles.

For high-risk changes and uncertain blocker or major findings, try to disprove each material finding in a separate pass. Re-read the relevant path yourself or ask a fresh reviewer. Record the result per finding without duplicating the full review.

If independent review is unavailable, perform a disciplined self-review and report independent review as **unexecuted**. Do not claim it happened.

## Repair loop

- Only for an authorized implementation or hardening task, return in-scope findings to the primary writer in `build`, then rerun affected checks.
- Re-review only the new diff and the immediate context of the fix, not the entire previous review.
- Start with a maximum of **two repair rounds**. If unresolved findings remain after two rounds, stop and reassess the approach with the user: narrow the scope, change the design, or accept the risk explicitly.
- Never weaken, skip, or delete a test, suppress a finding, or broaden an ignore rule to obtain a clean review.
- Do not reopen fixed findings unless the fix introduced a new, demonstrated problem.
- Record accepted risks with the owner and reason. Silence is not acceptance.

## Delivery decision

Request changes for a failed requirement or an unresolved blocker or major defect. Mark the handoff blocked for missing mandatory evidence, an unverified candidate or a pending review required by the project. Report optional independent review as unexecuted when unavailable. A fresh agent can provide a technical review. A named human or code-owner approval, when required, comes from that person. For an accepted residual risk, record the deciding owner, reason, mitigation and follow-up date or trigger.

## Report

```text
Scope: <base..head and paths reviewed>
Evidence reviewed: <diff, tests, docs>
Findings: <count by severity>
Independent review: <reviewer and scope | unexecuted>
Validation: <performed | not performed> — <scope>
Verdict: <ready | changes required | blocked>
```

List findings in severity order. End with residual risks and checks that were not executed.
