---
name: spec
description: "Define a product journey or resolve an open requirement or architecture choice before coding."
whenToUse: "The user requests a specification or an unresolved choice changes the required outcome."
---

# Spec

Check the request and project contracts first. If the intended outcome is clear and only the cause is unknown, investigate the failure directly.

Read the relevant project documents: `docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md` for user-facing work, `docs/QUALITY.md`, and the closest `AGENTS.md`. Use existing public contracts, terminology, and architecture. Do not invent product facts, schemas, or UI conventions. If `docs/PRODUCT.md` still holds template placeholders, fill its users, outcome, flows, and non-goals from available evidence first.

## Produce only what is needed

1. **Outcome** — the user-visible or system-visible result, in one or two sentences.
2. **Acceptance criteria** — numbered, observable, and testable. State what a failing case must do, not only the happy path.
3. **Scope** — what is included and what is explicitly excluded.
4. **Constraints** — compatibility, security, data, performance, migrations, dependencies, and repository conventions that bound the solution. Add accessibility and RTL here when relevant.
5. **Verification strategy** — the actual checks that will prove each criterion. Name candidate commands or test layers, but do not invent commands that the project does not provide.
6. **Open questions** — only questions that materially change implementation. Recommend a default answer and its consequence.

## New products and open-ended features

- Identify the primary user, what interrupts them today and the one journey that would make them choose this product. Use available examples or feedback. Label assumptions.
- Walk through the trigger, key interaction, visible payoff and recovery after interruption. Compare two plausible approaches on that same task, including friction and cost. Recommend one, state what would change the choice and defer secondary features.
- Give a short demonstration with representative input and a success signal. For visual work, specify the intended hierarchy, density and interaction feedback in terms the reviewer can observe. Keep subjective goals separate from functional requirements.

## Architecture choices

For a lasting boundary, data model or deployment decision, draw the smallest path from input to observable effect. Compare extending the current design with a credible alternative on invariants, next likely change, operating cost and reversibility. Record the choice, downside, owner if known and trigger to revisit it in the existing design record when authorized.

Identify the assumption most likely to invalidate the design. Propose a small disposable experiment, representative input and a result that would change the decision. For implementation, outline the first end-to-end milestone and the checks later milestones must preserve.

## For consequential decisions

Before coding, pair each required criterion with an example input, observable outcome and owner of any unresolved decision. For sensitive or cross-service work, name the actor, protected asset, trust boundary, invariant and failure effect. Include compatibility, rollout or recovery only where the change depends on them. Use the project's existing limits for latency, accessibility and data handling. If a limit determines acceptance and is unknown, surface that decision.

## Rules

- Keep a small spec to a short list. A large specification is justified only by genuine uncertainty or high risk.
- Prefer existing behavior and interfaces. Do not invent abstractions for a single use.
- When two options are close, choose the lower-risk, reversible one and record why.
- Defer work that depends on an unresolved user decision. Continue independent work within scope.
- Do not write code or start implementation while acceptance criteria are unresolved.
- Stop when the decision and checks are clear. For a design-only request, return the recommendation and experiment without changing files.
- For a specification request, return the spec and stop. If implementation is also requested, carry the agreed outcome, constraints and checks into `build`.
- Persist the spec in `docs/exec-plans/active/` only when the task is Complex or must cross sessions; otherwise keep it in the conversation.

## Short form

```text
Outcome:
Acceptance criteria:
1.
2.
Scope: in / out
Constraints:
Verification strategy:
Open questions (with recommendation):
```
