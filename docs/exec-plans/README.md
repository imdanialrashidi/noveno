# Execution Plans

Execution plans are durable handoff artifacts for Complex or multi-session work. They are not required for localized edits or ordinary short features.

Use `docs/exec-plans/active/<short-slug>.md` while work is active. Move the final plan to `docs/exec-plans/completed/` only when retaining the decision/evidence history is useful to the project.

Keep plans compact and factual. They should make a fresh agent productive without replaying the old chat.

Recommended structure:

```markdown
# <Task>

Status: active | blocked | complete
Updated: YYYY-MM-DD

## Goal

## Non-goals

## Acceptance contract
- [ ] A1 — observable criterion — proof required
- [ ] A2 — observable criterion — proof required

## Confirmed current state
- Facts established from code/runtime/tests

## Relevant surface
- Important files, modules, services, endpoints, tests

## Decisions
- Decision — rationale — consequence

## Evidence
- Command/tool — result
- Browser/API/measurement evidence

## Candidate and repair rounds
- Current candidate revision per repository, staged/unstaged/new paths and local changes
- Last proven outcome and evidence, including inputs, fixture or configuration version, and environment
- Review findings, repair rounds used, and pending approvals

## Risks / blockers

## Resume here
- Current failure or blocker — reproduction, risk, owner and recovery path
- Next safe step — what to recheck first in the live tree, expected result and next action
- What must not be overwritten
```

Rules:

- Do not paste raw transcripts or giant logs into the plan.
- Record outcomes and pointers to evidence instead.
- Do not mark acceptance complete without proof.
- Preserve unresolved hypotheses as hypotheses, not facts.
- On resume, read the current request and this plan first, then compare the live tree, instructions, contracts, fixtures and configuration before relying on an earlier observation. Re-run a focused check through the last proven path.
- Update the plan before a deliberate session handoff or context reset.
- The working tree and actual tests remain authoritative if the plan becomes stale.
