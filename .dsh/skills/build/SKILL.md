---
name: build
description: "Implement or resume an agreed change across affected components. Requires permission to edit."
whenToUse: "The change has clear enough acceptance criteria to implement, including normal features and bounded complex work."
---

# Build

Implement within the original request. A standalone review, check or assessment grants no edit authority.

## Before editing

1. Inspect the working tree and relevant contracts, code and tests. Read the closest `AGENTS.md` and the relevant project documents (`docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md` for UI work, `docs/QUALITY.md`), and the existing code around the change. Before the first edit under each path, check trusted instructions from its repository root through that directory, including local overrides. Read missing rules explicitly. A shell search can surface code without its rules.
2. Identify the existing architecture, patterns, dependencies and tests the new behavior must fit. Use repository search and focused reads; do not assume a language, framework or command from another project.
3. Derive observable criteria from the request and contracts. If they are missing and the task is not small, use `spec` first. State a compact contract for Standard or larger work: goal, non-goals, 3–7 observable criteria, and the proof expected for each. Reproduce and trace unknown causes.
4. Choose the smallest coherent slice that delivers the requested behavior. For complex work, write a short plan with bounded steps and a verification point for each step. Give each milestone a completion check and retain a regression case for earlier outcomes.
5. For a bug, reproduce or precisely characterize the failure first when practical. For performance work, capture a baseline. For browser-visible work, plan how the critical journey will be observed in a real runtime when one is available.

## When a boundary changes

Trace the caller → contract source → generated artifacts → direct and asynchronous consumers → observable effect. Use manifests, imports, build graphs, registrations and deployment configuration to find reverse dependencies. For affected links record location, owner if known, supported versions and the check that could reveal a missed change. Follow the owning generator. Recheck scope and rules at each repository. Report inaccessible consumers and continue authorized local work.

For a risky assumption, run the agreed small experiment on representative disposable data first. Compare with the decision threshold. If it fails, revisit the choice before expanding it. Carry the selected design through one usable path before adding breadth.

## Implement

- Keep one primary writer for the working tree. Do not run parallel code-writing agents on the same files.
- Preserve unrelated behavior. Avoid drive-by refactors, mass formatting, and speculative abstractions.
- Follow existing interfaces and dependency choices. Do not add a library for something the repository already solves.
- Handle relevant validation, cancellation, empty states, permissions, errors, and cleanup.
- Add or update tests when they protect a changed behavior or a realistic failure. Use `test-design` for difficult coverage. Do not write implementation-mirroring or coverage-only tests.
- Update the document owning a changed command, behavior, contract or architecture decision. Do not create a second source of truth.
- Do not add adjacent features, direct protected-branch mutations, merges, releases, deployments, or production actions outside the accepted outcome.

## Changes with operational consequences

Before a high-risk edit, state the affected actor, invariant, failure scenario and recovery path. Test applicable denial, invalid input, cancellation and rollback paths. Perform a security review and seek independent review where available.

- Before changing a dependency, check the package identity, source, version, license policy and lockfile changes. Inspect install hooks. Use the existing registry, scanner and update procedure where applicable.
- For stored data, preserve old-reader compatibility during rollout. Test partial completion and restart on disposable data. Identify the last reversible step and a restore or forward-repair procedure for changes that cannot be undone by reverting code.
- For permissions, record who may act on which resource and where that rule is enforced. Use synthetic data. Check that denial leaves protected state unchanged.

## Continuing across sessions

- On resumption, read the current request and the project's active issue or plan first. Confirm edit scope anew. Compare revisions, staged, unstaged and new files, instructions, contracts, fixtures, configuration and consumer versions with the checkpoint. Reconcile conflicting work and invalidate affected results. Rerun a focused check through the last proven path before relying on it.
- At a milestone, interruption or writer change, refresh the existing authorized record (such as `docs/exec-plans/active/<slug>.md`) or give a compact handoff in the response. Include goal and exclusions, decision and rationale, candidate per repository and local changes, last proven outcome and evidence, unresolved failure or risk and owner, repair rounds used and next safe action with its expected result. Keep sensitive data out.
- Continue through requested milestones while unblocked. Close or archive the plan by project convention after verification and review. Keep lasting decisions in their owning document. No new tracking files or external updates without authorization.

## Verify as you go

- Run focused checks after each meaningful stage, not only at the end.
- If a check fails, diagnose it. Do not hide it with a retry, a skipped test, or a broader pass.
- For a complex change, verify each bounded step before starting the next.
- If a tool, service, credential or permission is missing, mark the dependent check blocked and continue independent work. Pause dependent steps until the prerequisite is satisfied.
- Use `verify` for final evidence and `review` for the diff. When the runtime provides a browser capability, use it only for behavior that needs a real page; otherwise mark dependent criteria unproven.

## Finish

1. Read the complete diff. Remove temporary debugging, generated noise, and unrelated edits.
2. Confirm every acceptance criterion is addressed or explicitly reported as unmet.
3. Run `verify` for the final evidence and `review` for the diff. Fix actionable findings in `build`; re-review only the new changes. Keep the repair count across handoffs.
4. Report what changed, what was executed, and what remains unproven, blocked or unexecuted.
5. Solo default: leave the proven change in the working tree. Team delivery only on request: follow `docs/GIT_POLICY.md` and use `scripts/deliver-pr.mjs` for the scoped PR handoff.
6. For a release, hand off the candidate, consumers, config or migration order, owner, observation window and stop/recovery condition. Report deployment only when separately authorized and observed.

## Stop conditions

Pause work that depends on a user-owned product or architecture decision. Never weaken a test, bypass a control or modify unrelated code to make progress. When no safe in-scope action remains, name the blocker and the smallest next step. After two unsuccessful review repair rounds, stop repairs and reassess with the user.
