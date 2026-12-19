# Agent Workflow

This is the project's agent execution model. It adapts [dsh-workflow](https://github.com/imdanialrashidi/dsh-workflow) (v0.4) to Noveno: direct implementation remains the default, structure appears only where risk or uncertainty justifies it, and DSH provides the runtime rather than a custom plugin or command set.

`AGENTS.md` is the short entry point. This document owns routing, skill selection, and completion. [QUALITY.md](QUALITY.md) owns acceptance, evidence, test value, review, and security. [HARNESS.md](HARNESS.md) owns execution mechanics and recovery. [GIT_POLICY.md](GIT_POLICY.md) owns team delivery.

## Principles

1. **One primary writer.** A change has one writer responsible for the working tree. Delegated agents are for independent work such as review or investigation, not parallel edits to the same files.
2. **Plan only as much as needed.** Planning is a tool for complexity and risk, not a mandatory stage.
3. **Small, coherent changes.** Tie every change to explicit acceptance criteria and keep unrelated refactors out.
4. **Evidence over confidence.** Completion depends on executed checks and inspectable output, not a plausible narrative.
5. **Independent review where it adds value.** Review is risk-based and evidence-driven, not a ceremony.
6. **Repository-local context.** Instructions and project knowledge live with the code, stay concise, and have one owner per fact.
7. **Native DSH first.** Use DSH's instruction loading, skills, tools, permissions, and optional subagents. Do not build parallel orchestration.
8. **No silent authorization.** Workflow text never grants permission, bypasses an approval policy, or makes a sensitive action look routine.
9. **Repository independence.** The workflow does not assume a language, framework, package manager, or build system for other projects; this repository's commands are its own.

## Decision model

Start from the requested outcome. Carry the original edit scope, agreed criteria and current evidence across phases. An explanation may need no skill. A standalone specification, test design, verification, review or readiness assessment ends with its requested output. A finding or a skill invocation cannot authorize a repair.

| Situation                         | Path                                                                                                                               | Required evidence                                                                          | Independent review                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------ |
| Small, clear, low risk            | Inspect → implement → targeted verification → diff review (`/quick-fix`)                                                           | A real check for the changed behavior and the inspected diff                               | Not required                               |
| Normal feature                    | Brief acceptance criteria → implement → verify → review (`/build`, `/verify`)                                                      | Criteria mapped to checks; diff self-review                                                | Optional                                   |
| Complex change                    | Inspect dependencies and architecture → concise plan → implement in bounded steps → verify each stage → review                     | Staged evidence; integration or contract checks where relevant                             | Recommended                                |
| High-risk change                  | State invariant and risks → resolve open decisions → implement with negative tests → verify → security review → independent review | Negative paths, failure/rollback evidence, security review                                 | Required when a reviewer is available      |
| Production readiness or hardening | Identify candidate and workload → select applicable gates → exercise failure and recovery → hand off to release owner              | Evidence for required gates, rollout stop condition, recovery method and accountable owner | Follow the project's release review policy |
| Existing change review            | Inspect the actual diff and context → review only (`/review`)                                                                      | Findings with scenarios; no edits during review                                            | Optional second reviewer                   |
| Verification only                 | Match criteria to current evidence → run missing or requested checks → report verdict                                              | Check results and gaps without implementation edits                                        | Report separately if required              |

Risk is set by the change, not by the author's confidence. A small diff in authentication, billing, migrations, CI, installers, or data deletion is still high risk. Other high-risk categories include workflow policy and sandbox or approval behavior; the full list lives in [QUALITY.md](QUALITY.md#when-review-is-required).

Use `/production` ([the production skill](../.dsh/skills/production/SKILL.md)) for a launch, an operational readiness assessment or an explicit hardening request. It can run on an existing release candidate. Routine development continues to use the paths below.

### Small and low risk

Use `/quick-fix`. Locate the cause, make the smallest fix, run the narrowest real check and inspect the diff. These steps are part of the skill. Load additional procedures only for a separate need. When the expected result is clear but the cause is unknown, reproduce and trace the failure. Move deeper investigation to `/build`.

### Normal feature

Use `/spec` only when the request leaves a real decision open. Otherwise state acceptance criteria in the response or task, then use `/build`, `/verify`, and `/review` when justified. The criteria need not be a separate file.

### Complex change

Inspect the relevant architecture, dependencies, and callers before editing. Write a concise plan with bounded steps and a verification point for each step. Use `/build`; verify each meaningful stage instead of waiting until the end. Keep the plan in the conversation unless the repository already treats plans as artifacts; do not add process files speculatively. Durable plans live in `docs/exec-plans/active/` only when work crosses sessions.

### Large products and work across sessions

Choose the rows relevant to the change. A local typo in a large workspace still follows the short path.

| Decision                                      | Procedure                                    | Useful output                                                           |
| --------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------- |
| Which experience will users choose?           | `/spec`                                      | One demonstration, compared alternatives, priority and non-goals        |
| Which design can survive the next change?     | `/spec` architecture choices                 | Decision, cost, reversible experiment and a reason to reconsider        |
| Who depends on this behavior?                 | `/build` boundary changes                    | Affected paths, owners, deployed versions and checks                    |
| Can a later session continue?                 | `/build` continuation and `docs/exec-plans/` | Current checkpoint and a fresh observation on resumption                |
| Which regression would invalidate the design? | `/test-design` and `/review`                 | A concrete counterexample, enforcement point and check                  |
| Did the outcome survive the whole path?       | `/verify` integration                        | Readback through the affected consumer, including replay where relevant |
| Can the user finish and recover?              | `/verify` user experience                    | Separate observations for appearance and interaction                    |
| Is the claim about speed or scale supported?  | `/verify` performance and `/production`      | Matched comparison and observed operating limits                        |

Use the project's existing issue, plan or decision records. For one active effort in this repository, use `docs/exec-plans/active/<slug>.md` and keep it current at milestones, interruptions, and writer changes. When several efforts run concurrently, keep one named plan per effort and move completed records to `docs/exec-plans/completed/` by project convention when that history is worth retaining. Link lasting choices to the owning `docs/DESIGN.md` or `docs/ARCHITECTURE.md` decision record. Package-specific `AGENTS.md` files can name a different owner or check; keep common rules at the root.

A resumable checkpoint records the goal and exclusions, decisions and rationale, candidate per repository and local changes, last proven outcome and evidence, unresolved failure or risk and owner, repair rounds used, and the next safe action with its expected result. On resume, recheck the live tree, instructions, contracts, fixtures, configuration and consumer versions before relying on an earlier observation.

### High risk

High risk includes authentication or authorization, secrets, payments or lead delivery, personal data, destructive operations, migrations, public API or schema changes, concurrency, dependency/runtime upgrades, CI or release automation, installers, workflow policy, and sandbox or approval behavior.

For these changes:

- state the threat or failure being prevented;
- test the denied, invalid, cancelled, and rollback paths, not only the happy path;
- perform a security-focused review using `/review`;
- obtain independent review with a fresh-context `subagent` when available; otherwise report it as unexecuted;
- record accepted risks and their owners explicitly.

## Verification and statuses

`/verify` discovers and runs the project's actual commands. Every check is reported as `passed`, `failed`, `blocked`, `unproven`, or `unexecuted`. The definitions and evidence requirements live in [QUALITY.md](QUALITY.md); the execution procedure is in [the verify skill](../.dsh/skills/verify/SKILL.md). The final report must not collapse categories into "done".

A missing tool is `blocked`, not `passed`. A skipped check is `unexecuted`, not `passed`. A claim supported only by inspection is `unproven`. Verification returns `pass`, `fail`, or `incomplete`; review and production return `ready`, `changes required`, or `blocked`.

## Review and repair

Review looks for actionable defects with a concrete failure scenario and location. It is not a style pass. In an implementation or hardening task, return in-scope findings to the primary writer in `/build`. Keep the same repair count when switching phases or resuming. For risky changes, use a fresh-context DSH `subagent` for independent review and, where warranted, a separate validation pass for blocker or major findings. Follow [QUALITY.md](QUALITY.md#review-policy) and [the review skill](../.dsh/skills/review/SKILL.md) for finding standards, validation, repair limits and escalation. Repair is capped at two rounds; if unresolved findings remain, stop and reassess with the user. Never weaken tests or suppress a valid finding to get a clean report.

## Context and project knowledge

A short entry point plus focused documents beats a giant instruction file. The project uses this structure:

| Document               | Owns                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `AGENTS.md`            | Standing instructions, commands, boundaries, and links to deeper documents            |
| `docs/PRODUCT.md`      | Problem, users, outcomes, non-goals, and success signals                              |
| `docs/ARCHITECTURE.md` | System map, components, boundaries, invariants, and failure modes                     |
| `docs/DESIGN.md`       | Interfaces, states, error behavior, compatibility, and design decisions               |
| `docs/QUALITY.md`      | Verification commands, test layers, review policy, risk areas, and definition of done |
| `docs/WORKFLOW.md`     | This execution model and skill selection                                              |
| `docs/HARNESS.md`      | Runtime tools, context, recovery, and delivery mechanics                              |
| `docs/GIT_POLICY.md`   | Opt-in team delivery and the scoped PR helper                                         |
| `docs/exec-plans/`     | Durable multi-session execution state, when work needs it                             |

Update the owning document in the same change when behavior, contracts, commands, or architecture change. Keep the entry point short and link to detail instead of duplicating it. Delete stale sections rather than letting them mislead the next agent.

## Skill usage in DSH

DSH discovers skills from the project and user skill roots, injects a catalog into the session, and lets the model load a skill with the `skill` tool. A user can also invoke a user-invocable skill with a `/name` token in direct input, for example `/quick-fix` or `/review`. These names are not generated slash-command files; they are DSH skill names.

- Project skills live in `.dsh/skills/<name>/SKILL.md`; a same-name project skill shadows a user-level one.
- Project instructions are loaded from the repository `AGENTS.md` chain. Nested instructions are discovered when a first-party read/write/edit reaches a deeper directory; do not assume `docs/*.md` is injected automatically.
- Use the skill that matches the current action. Use `/test-design` when coverage or failure modes need deliberate design. Reuse an instruction body already present for the same trusted source, including direct invocations. After a scope change, override, edit, or lost context, confirm the applicable source and load missing or stale instructions. A catalog summary alone cannot replace a body. If a skill is unavailable, follow the same phases manually.
- Keep one writer. Give optional reviewers an independent question about a specific risk and the exact candidate. Mandatory reviews follow the [review policy](QUALITY.md#when-review-is-required) and the project's approval rules.
- Use `subagent` for a fresh context; do not use `subagent_fork` when independence matters because it inherits completed history.
- DSH is a developer preview. The upstream v0.4 pack documented local instruction and skill discovery checks against DSH `0.2.1-rc.2`, `0.2.2-rc.5`, and `0.3.0-rc.1`. This project's skills were last verified against `0.2.1-rc.2`; re-check instruction paths and skill discovery after an upgrade, then update this document and the checks with evidence. Do not document an unverified feature as supported.

## Delivery

The default is solo work: implement, verify, and leave the proven change in the working tree. No commit, push, branch, or PR unless the current request explicitly asks for team delivery.

Team delivery follows [GIT_POLICY.md](GIT_POLICY.md) through the project-owned helper `scripts/deliver-pr.mjs`, which is a delivery capability rather than part of the DSH runtime. It commits only explicit files, pushes only the captured commit to the fixed `ai-changes` branch, and creates or updates the related PR. It never merges, deploys, force-pushes, or writes to `main`.

## Completion

A handoff should communicate the following, including when work is incomplete:

- every acceptance criterion is met or explicitly reported as unmet;
- the actual checks have been run and their statuses are recorded;
- the diff has been reviewed and actionable findings are resolved or explicitly accepted;
- documentation owned by the change is updated;
- the verification verdict follows [QUALITY.md](QUALITY.md) and the review verdict follows its review policy.

For a high-risk delivery, also record the exact candidate, the owner's release decision, the first signal of harm and the recovery path. Record an unavailable review or staging check explicitly. A required gap keeps the handoff blocked. For a localized fix, a check result and a diff review usually suffice.
