# Contributing

Contributions should improve representative task outcomes, reduce risk/cost, or make the workflow easier to operate. More prompt text or orchestration is not automatically an improvement.

## Setup

1. Use Node.js 22.19.0 or newer.
2. Use DeepSeek Harness (DSH), for example `npx @deepseek-ai/dsh web`. No workflow plugin, command pack, MCP server, or extra project package is required. DSH loads `AGENTS.md` and the project skills in `.dsh/skills/` automatically.
3. Review `.dsh/skills/` and `scripts/` before trusting the repository.
4. Run `bash scripts/verify.sh` before and after a workflow change.

## Change contract

For a non-trivial change, state:

- problem and accepted outcome;
- explicit non-goals;
- observable criteria and proof;
- compatibility, security, data, accessibility, performance, visual, and operational risk where relevant;
- rollback or targeted reversal.

Preserve unrelated work and keep one primary writer. Do not add dependencies without a concrete benefit over current/platform capabilities.

## Workflow-policy changes

Workflow maintenance is allowed in the default autonomous mode. The project adapts [dsh-workflow](https://github.com/imdanialrashidi/dsh-workflow) v0.4. Keep changes explicitly scoped, update `AGENTS.md`, `docs/WORKFLOW.md`, `docs/HARNESS.md`, `docs/QUALITY.md`, the affected `.dsh/skills/` files, and the drift checks together, then rely on the tested diff/CI evidence rather than a startup flag.

Run:

```bash
bash scripts/verify.sh
```

Rely on the tested diff and CI evidence. Do not publish model-eval artifacts containing repository content or credentials.

## Frontend contributions

- Follow the accepted `docs/DESIGN.md`; update it before introducing a new visual direction.
- Prove the critical journey and required states in the real browser.
- Include deterministic desktop/mobile/demanding-state evidence for a material visual change.
- Report `docs/DESIGN.md` hard gates and craft score; aesthetics never cancel a functional/accessibility/performance failure.
- Record third-party font/media/icon source and license.

## Pull request evidence

Complete the pull-request template. Link exact commands and outcomes, not “tests pass.” Include screenshots only when they are deterministic, non-sensitive, and materially help review.

Report vulnerabilities privately using `SECURITY.md`, not a public issue or pull request.
