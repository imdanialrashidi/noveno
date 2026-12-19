# Quality Contract

Evaluator-facing quality bar for meaningful changes. Keep it project-specific; a stale or generic checklist is not evidence.

Quality means the change does what was agreed, under the conditions that matter, and the evidence is inspectable. Confidence, effort, or a clean-looking diff is not evidence.

## Release rule

A change is not complete because the code compiles or the happy-path check passes. Every accepted behavior must be implemented rather than stubbed, exercised at the appropriate layer (real run, not opinion), and supported by evidence.

A required criterion that is unproven is **not passed**. Check status (`passed`, `failed`, `blocked`, `unproven`, `unexecuted`) and verdict (`pass`, `fail`, `incomplete` for verify; `ready`, `changes required`, `blocked` for review and production) are distinct. The final report must not collapse them into "done".

## Acceptance criteria

Acceptance criteria are part of the change, not an optional introduction. They must be:

- **Observable** — stated as an outcome someone can verify, not as an implementation task.
- **Testable** — mapped to a check or a clearly described manual/runtime observation.
- **Bounded** — specific enough to exclude unrelated work.
- **Failure-aware** — include the denied, invalid, empty, cancelled, or rollback case when those paths matter.

For a small fix, one sentence of expected behavior is enough. For a normal feature, use a short list. For a complex or high-risk change, include constraints and negative paths. Planning effort scales with risk; acceptance criteria do not disappear.

## Evidence standard

Every completed check records:

- the exact command or operation;
- the working directory;
- the exit code;
- the output that supports the conclusion, trimmed to what is relevant.

For a runtime or manual check, record what was started, what was observed, and what could not be observed. "Looks correct" is not evidence.

### Result categories

| Status         | Meaning                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------- |
| **passed**     | The check executed and succeeded.                                                                   |
| **failed**     | The check executed and failed.                                                                      |
| **blocked**    | A missing tool, service, credential, platform, or permission prevented execution. Name the blocker. |
| **unproven**   | A claim rests on inspection or reasoning rather than execution.                                     |
| **unexecuted** | A check was available or planned but did not run, was skipped, or was cancelled.                    |

A skipped test is unexecuted, not passed. A test suite that was never discovered is not a pass. A failure in an unrelated check is still a failure to report until it is shown to be pre-existing and irrelevant.

### Verification selection

Use the project's actual commands. Read its `AGENTS.md`, README, contributor guide, CI workflow, task runner, and manifests. Do not impose a language, package manager, or test layout.

Select checks by the changed surface and the risk:

- changed local behavior → focused unit or integration test;
- changed interface or schema → contract or compatibility test;
- changed data path → migration, rollback, and integrity checks;
- changed security boundary → denial, authorization, and secret-handling checks;
- changed build or release path → build and packaging checks;
- UI or runtime behavior → start the application and observe it, when the project supports that.

Broad suites are useful after focused checks pass, but a broad green run does not excuse an untested acceptance criterion.

### Reusing evidence

An earlier result can satisfy a check when its scope, inputs, environment and candidate still match and the project permits reuse. Cite the original observation. The same commit can have a different local diff, test filter, fixture, dependency set or recovery snapshot. Reassess the affected evidence after each change. Retain the original failure history and honor mandatory fresh runs. The [verify procedure](../.dsh/skills/verify/SKILL.md#reconcile-earlier-results) covers the decision for each check.

### Missing prerequisites

When a required tool or service is absent:

1. Report the check as **blocked**, with the missing prerequisite.
2. Do not install a new toolchain or dependency into the project just to make a check appear to run, unless the user asked for that change.
3. If the project defines a supported container or bootstrap path, use it only when it does not modify unrelated configuration.
4. Continue with the checks that can run and state what remains unverified.

## Functional completeness

For accepted scope:

- controls that imply behavior must actually perform that behavior;
- persistence must survive the lifecycle promised by the product;
- displayed state must come from the authoritative source rather than a convenient fake;
- required error, empty, loading, disabled, success, permission, retry, and recovery states must behave coherently;
- no accepted feature may be satisfied by a placeholder, TODO handler, mock response, display-only control, or hard-coded success path unless the contract explicitly says it is a prototype.

## Correctness

- Preserve domain invariants across success and failure paths.
- Validate external/untrusted data at boundaries.
- Handle retries, duplicate requests, time, rounding, ordering, partial failure, and concurrency where they are material to the changed behavior.
- A production bug should gain regression evidence when practical.
- Checks should assert behavior and contracts rather than implementation trivia.
- A new regression test should demonstrably fail on pre-fix behavior (or a safe focused mutation) when practical, then pass after the fix.
- Generated checks must build, pass reliably, add a distinct behavioral signal, and isolate relevant state; line coverage alone is not acceptance evidence.

## Test quality

A worthwhile test detects a realistic incorrect behavior. It is not valuable because it increases a coverage number, mirrors the implementation, or repeats an assertion already covered at another layer.

- Prefer observable outcomes over private internals.
- Include boundary and negative cases for changed contracts.
- Mock only external, slow, nondeterministic, or unsafe dependencies, and verify the interaction that matters.
- Keep tests deterministic and isolated; control time, ordering, randomness, and shared state.
- Do not weaken an assertion, skip a test, widen an ignore rule, or delete coverage to obtain a green result.
- A test that cannot fail against a plausible wrong implementation is not evidence.

`/test-design` owns the detailed Test Value Gate — apply it before adding or materially changing tests. `No new test` is acceptable for behavior-neutral changes or behavior the suite already proves. Coverage, assertion count, and test count are diagnostic signals, not acceptance goals.

## Security and data integrity

For trust-boundary changes, apply a focused risk review.

At minimum:

- authorization and ownership are enforced server-side where a server boundary exists;
- client-provided roles, prices, payment/subscription states, ownership, and permissions are never authoritative;
- secrets and sensitive data do not enter source, logs, screenshots, fixtures, prompts, or public artifacts;
- money/callback/state-transition operations are verified, idempotent, replay-aware, and auditable where applicable;
- schema/data changes have compatibility, rollback/recovery, and failure-path reasoning.

## Review policy

This repository consolidates review policy here. Review exists to catch defects before they ship and to create shared understanding. Most defects should be caught before human review, findings should be filtered for noise, review effort scales with risk, and re-review is bounded. This adaptation does not claim the results of the source team.

### When review is required

| Change               | Review                                                                                                         |
| -------------------- | -------------------------------------------------------------------------------------------------------------- |
| Small, low risk      | Self-review of the diff.                                                                                       |
| Normal feature       | Self-review plus targeted review of the changed behavior.                                                      |
| Complex change       | Review after the integrated change, with checks per stage.                                                     |
| High risk            | Security-focused review, independent review when available, and validation of blocker or major findings.       |
| Existing change      | Review the actual diff and context without editing during the review phase.                                    |
| Production readiness | Apply the release/hardening gates and independent review required by the change and the project release owner. |

High-risk categories include authentication and authorization, secrets, payments or lead delivery, personal data, migrations or deletion, public API or schema changes, concurrency, dependency/runtime upgrades, CI and release automation, installers, workflow policy, and sandbox or approval behavior.

An independent reviewer is valuable when it has fresh context and the actual diff. A second agent that shares the author's assumptions and history is not independent review.

### Focused risk review

Review only the accepted scope and actual diff. Trace changed trust boundaries, input-to-sink data flows, state transitions, public contracts, dependencies, and operational behavior; check the actual controls and checks before reporting a finding.

Check only relevant failure paths: authorization/tenant isolation, injection and unsafe files/URLs, credential/session handling, payment/replay/idempotency, races and partial writes, timeout/cancellation/recovery, unbounded work, inaccessible/error states, dependency/CI mismatch, migration rollback.

### Finding admissibility

A finding must include:

- a precise file and line or tight range;
- a concrete trigger, not a hypothetical;
- the resulting impact and who experiences it;
- a severity;
- the smallest actionable fix;
- evidence, such as a code path, test, or reproduction;
- whether the problem is pre-existing.

Severity:

- **blocker** — security flaw, data loss or corruption, broken core behavior, or an unrecoverable contract violation.
- **major** — a likely user-visible regression or a contract violation that should be fixed before merge.
- **minor** — a real defect with limited impact; may be deferred with an explicit decision.

Style, naming, formatting, diagnostic wording, and cleanup are out of scope unless an explicit repository rule makes them a contract or the issue causes a material failure. Report a finding only when a concrete failure scenario exists. "This might be a problem" and "consider improving" are not findings.

### Noise control

A review that reports many non-defects is not a better review. Noise is especially expensive when the author is an agent, because a weak finding creates another fix-and-review round.

- Deduplicate findings with one cause. Report the cause once and list the affected locations.
- Do not repeat a fixed finding or a finding already raised in the current cycle.
- Require a failing scenario. "Could be cleaner" is not a defect.
- Prefer one substantiated blocker over a list of speculative concerns.
- Report clean results plainly when the change is clean.
- When a finding class recurs, fix the source: the owning document, a test, or a lint rule. Do not add the same comment every time.

### Independence and validation

Use DSH's native subagents for independent work when they are available:

1. **Generation** — a fresh-context child reads the diff and surrounding code and returns findings in the required schema. It must not edit.
2. **Validation** — for high-risk changes or uncertain blocker/major findings, a separate fresh child, or a disciplined second read, attempts to falsify each finding against the code.

The validator answers whether the trigger is real, whether the line is correct, and whether the fix would address the cause. Validation is scoped to the findings; it is not a full second review. Record which findings were validated.

If subagents are unavailable, perform self-review, state that independent review was unexecuted, and do not imply that it happened.

### Convergence and finding lifecycle

Agent authors and agent reviewers can otherwise keep each other busy indefinitely.

- A review-only request ends with the report. Within an authorized implementation or hardening task, repair in-scope findings in `build` and rerun affected checks.
- Re-review only the new diff and its immediate context after fixes.
- Start with a maximum of **two repair rounds**. If findings remain unresolved after two rounds, stop and reassess with the user: narrow the scope, change the approach, or accept the risk explicitly.
- Do not reopen a resolved finding unless the fix introduced a new, demonstrated problem.
- Do not expand a review into unrelated pre-existing code. Report adjacent pre-existing risks separately and do not let them block the change unless the change makes them exploitable or materially worse.

Finding lifecycle: **reported** → **validated** → **fixed** → **verified** → **re-reviewed** (only when the fix could change behavior outside the original finding) → **closed or accepted** (accepted only with an owner and reason).

### Prohibited review shortcuts

Never:

- weaken, skip, delete, or rewrite a test to make a finding disappear;
- suppress a finding, broaden an ignore rule, or narrow the review scope without the user's explicit decision;
- approve a change with an unresolved blocker and call the approval implicit;
- let an automated reviewer approve on behalf of a human where the project requires human approval;
- claim an independent review that did not occur.

Accepted risk belongs to the user or owner, with the reason recorded. Silence or an expired review round is not acceptance.

### Review output

The reviewer reports scope, evidence reviewed, findings by severity, independent-review status, validation status, residual risks, and a verdict: `ready`, `changes required`, or `blocked`. Findings must be actionable without reading a transcript.

A failed requirement or open blocker/major defect yields **changes required**. With no demonstrated failure, missing mandatory verification or a pending required review yields **blocked**. Use **ready** when the agreed scope is verified and remaining risks have a recorded disposition. Identify the actual reviewer, the snapshot reviewed and any outstanding human release approval. Readiness does not execute a release.

## User-facing quality

For rendered interfaces:

- exercise the critical journey in the real application with the runtime's browser capability when browser behavior matters and the capability is available;
- preserve keyboard access, visible focus, semantic controls, labels, contrast, touch targets, and reduced-motion behavior;
- check realistic data, long text, localization/RTL when relevant, and at least one narrow viewport for mobile-facing surfaces;
- follow the accepted `docs/DESIGN.md`; reuse existing design tokens/components when sound, change deliberately when the direction requires it;
- do not add explanatory copy that merely restates obvious UI;
- visual polish cannot compensate for missing interaction depth or broken behavior.

Default accessibility baseline when the product has not chosen a stricter target: WCAG 2.2 AA, text contrast ≥ 4.5:1 (3:1 large text), non-text UI/state contrast ≥ 3:1, reflow at 320 CSS px, usable at 200% text zoom with visible focus and meaning not carried by color alone.

## Reliability and performance

Apply only where relevant to the changed path:

- avoid unbounded reads/work, N+1 access, duplicate calls, uncontrolled concurrency, blocking hot paths;
- use explicit timeouts/cancellation/retries where the boundary requires them;
- preserve meaningful non-sensitive logs or diagnostics for critical transitions;
- performance claims require a reproducible baseline and after-measurement;
- a flaky check or intermittent runtime path is a reliability defect, not permission to weaken the gate.

For production web surfaces without accepted product-specific field budgets, target Core Web Vitals `good` at p75 segmented by mobile/desktop: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Before field data exists, require an accepted repeatable lab budget plus rollout checks; lab results are pre-production signals, not field proof.

## Maintainability and architecture

- Prefer existing project patterns and stable framework/platform primitives.
- Keep public interfaces small and backward-compatible unless a breaking change is accepted.
- Keep business rules separable from presentation/transport when the existing architecture supports it.
- New abstractions should solve more than one real current use case or remove a demonstrated risk/duplication.
- New dependencies require a concrete benefit over existing/platform capabilities — DSH already provides repository search, shell execution, web access, skills, and optional subagents; adding a package that duplicates them needs justification.
- Architecture invariants that matter repeatedly should be enforced mechanically with types, lint rules, structural tests, schemas, or CI rather than prose alone.

## Evidence hierarchy

Prefer stronger evidence when practical:

1. deterministic automated check of the accepted behavior;
2. real `bash`/test run, or browser exercise of the relevant journey when the runtime provides a browser capability;
3. type/lint/structural analysis and code inspection for invariant classes;
4. reproducible measurement for performance/reliability claims;
5. focused independent-evaluator inspection (`/review`) for aspects that cannot be automated economically.

A reviewer or subagent opinion alone is not proof. Never report a test or check as passed unless its command was executed and its result was observed.

## Roles

- The **writer** implements the change, runs focused checks, inspects the diff, and fixes findings.
- The **verifier** discovers and executes checks, records evidence, and does not modify source while verifying.
- The **reviewer** finds defects and validates claims; the reviewer does not edit during the review phase.
- The **user or owner** decides product direction and explicitly accepts residual risk. A workflow cannot accept risk on the user's behalf.

## Evaluator rubric

Judge the accepted contract, not adjacent scope. For each criterion return one of:

- **passed** — implementation and evidence satisfy the criterion;
- **failed** — evidence demonstrates incorrect/incomplete behavior;
- **blocked** — a genuine prerequisite prevents verification;
- **unproven** — implementation may exist but adequate evidence is missing;
- **unexecuted** — a planned or available check did not run.

The overall task cannot be called complete while a required criterion is `failed`, `blocked`, `unproven`, or `unexecuted`, or while a required independent review has an unresolved blocker/major finding. Verification returns `pass`, `fail`, or `incomplete`; review and production return `ready`, `changes required`, or `blocked`.

## Release handoff for this project

Fill this only for a deliverable with deployment or distribution consequences. Link the existing CI run, PR, runbook, or setup record, and keep sensitive values out of the record.

| Decision or observation            | Project evidence                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Reviewed revision and deliverable  | `<commit plus any local changes, build identifier or artifact digest>`                                              |
| Required human approval and checks | `<owner, protected branch or environment, trusted CI run and status>`                                               |
| Dependency or build changes        | `<approved registry, locked inputs, scan disposition, SBOM or signed provenance verification when required>`        |
| Compatibility and rollout          | `<affected consumers, order, first cohort, configuration or migration steps>`                                       |
| Detect and recover                 | `<signal, observation window, stop threshold, operator, rollback or forward-repair procedure and rehearsal result>` |
| Residual risk                      | `<decision owner, mitigation, follow-up date or trigger>`                                                           |

A local build, an independent technical review, owner approval, and an observed production rollout are separate pieces of evidence. Use `docs/ops/runbook.md` for operation and recovery and `docs/ops/setup-checklist.md` for founder provisioning; follow `docs/GIT_POLICY.md` for the scoped PR handoff.

## Project-specific quality invariants — Noveno website

Confirmed rules for this project (source: `docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, Master Spec §19/§50/§51/§61/§62). Enforce mechanically where a check already exists; future checks are listed under each rule.

1. **Persian-first, RTL-first.** Every page renders `fa` + `dir="rtl"`; no LTR leakage in layouts or copy. Mechanical check once the Astro app exists: structural test over built HTML.
2. **Static by default; no client UI framework.** No React/Vue/Svelte; interactivity only via Astro components and framework-free TS modules; no SSR. Mechanical check once the app exists: `package.json` dependency assertion + build output inspection.
3. **No fabricated proof.** Case studies/projects must be real; results evidence-backed (Spec §19, §21.7); demo/concept content must be visibly labeled; no fake testimonials/logos; no sales guarantees in copy. Check: content review step in `/review` plus copy fixtures in tests when content lands.
4. **Audit form is business-critical.** Server-side validation, abuse mitigation, no silent failure, no false success, attribution preserved; every accepted submission is delivered as **email via Web3Forms**, and the visitor sees success only after Web3Forms confirms acceptance (no database — 2026-10 email-only architecture, Spec §61–62 adapted). Check: function-level tests at implementation (defect-sensitive: must fail on pre-fix behavior) + client journey tests proving thank-you requires confirmed delivery.
5. **Secrets stay out of the repository.** `.env*` ignored except `.env.example` (names only, never values); build values only in GitHub Actions repository variables. Check: `bash scripts/verify.sh` secret scan + `scripts/check-project-contract.mjs` `.env.example` value scan (exists, run via `scripts/project-verify.sh`).
6. **Light/dark themes with system default, persisted override, no incorrect-theme flash; tokens from the accepted anchors in `docs/DESIGN.md`.** Check: browser theme-flash/contrast evidence via the runtime's browser capability when available.
7. **Accessibility baseline WCAG 2.2 AA** (keyboard, focus, labels, contrast 4.5:1/3:1, reduced motion, no color-only meaning) and **mobile-first** (320px reflow, tap targets, click-to-call). Check: browser QA gates.
8. **Performance is a product requirement**: static rendering, minimal JS, optimized self-hosted assets; CWV `good` targets pending an accepted lab budget. Check: lab measurement at build; there is no RUM on GitHub Pages.
9. **No speculative infrastructure**: new dependencies/services need a concrete current benefit; GitHub Pages compatibility (no server runtime) where practical. Check: dependency review in `/review`.

Canonical commands:

- Full canonical gate: `bash scripts/verify.sh` (DSH workflow self-checks + secret scan, builds the project so structural tests run against a fresh `dist/`, then runs `scripts/project-verify.sh`, `npm run check`, and `npm test`; CI mirrors this in `.github/workflows/quality.yml`).
- Project doc/branding/contract checks: `bash scripts/project-verify.sh` (fast, static).
- Affected/feature lanes: `/verify` (exact new test first, then nearest existing tests by code reference; unmatched files use the feature lane or the full gate).
- Contract tests: `node --test tests/*.test.mjs` (project suite; structural tests assert a fresh `dist/` — run the full gate, not bare `npm test`, on a clean checkout).
- Workflow runtime: DSH, with project skills in `.dsh/skills/`; no workflow plugin, command pack, or extra package. Project instructions live in `AGENTS.md`; the execution model is `docs/WORKFLOW.md`; the workflow adapts `dsh-workflow` v0.4.
- Browser QA: the runtime's browser capability when available; accessibility snapshots and DOM/console/network evidence first, screenshots under `.artifacts/` as reproducible artifacts. Deterministic browser tests stay separate from interactive exploration.

Do not invent quality targets that the product or repository has not accepted.
