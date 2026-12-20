# Architecture Decisions — Noveno Website

Durable constraints and accepted decisions only. Where the Master Spec (Spec §59) and the accepted bootstrap overrides differ, the bootstrap overrides win; conflicts are noted below.

## Current system

- **Runtime/platform:** **Astro 7 + TypeScript, statically rendered**. Output deploys to **GitHub Pages** (custom domain `noveno.ir`) from CI. There is no server runtime: no Pages Functions, no SSR, no API routes.
- **Pricing:** Fixed whole toman in src/data/pricing.ts, formatted in millions with Persian digits.
- **External services:** Direct messaging replaces Web3Forms. The site has no lead database or delivery integration.
- **Deployment topology:** static assets on GitHub Pages built and uploaded by `.github/workflows/quality.yml` after the canonical gate. Nothing executes server-side; GitHub Pages cannot set response headers or 301 redirects.
- **Single-request pages:** `scripts/inline-critical.mjs` (postbuild) inlines CSS and bundled module JS into each page and removes the font preload. Reason: on some networks every subresource request to the custom domain stalls while the document still loads (observed 2026-10-31), so a page that needs a stylesheet never renders. Page images and fonts are rewritten to jsDelivr URLs pinned to the deployed commit (`GITHUB_SHA`), since subresource requests to the custom domain stall on the same networks; a small inline loader registers the fonts with a 2.5 s abort. A hostile or offline CDN degrades to the CSS fallback stack, never to a blank page.

## Trust boundaries and critical data flows

1. **Public static site** → optional copy of public brief → visitor opens a fixed messenger URL. Only allowlisted service labels enter the brief via textContent.
2. Everything else on the site is static and contains no secrets and no dynamic data. Legacy `/insights/*` links are forwarded to `/blog/*` by the built `404.html` (a visitor-side redirect, not a 301).

## Non-negotiable invariants

- **Static by default:** no SSR; no conventional backend, authentication system, CMS, custom CRM, or client portal.
- **No client UI framework:** no React/Vue/Svelte; interactivity via Astro components + small framework-free TypeScript modules (bootstrap override vs Spec §59's "React only where it adds real value").
- **Persian-first, RTL-first** rendering; light+dark themes with system default, persisted explicit override, and no incorrect-theme flash on first paint.
- **Success semantics:** the old confirmation URL offers follow-up instructions only.
- **No fake trust boundary:** with no server runtime, the site must not imply server-side validation. Any future server-side gate is new architecture, not a hidden assumption.
- **No secrets in the repository** (`.env*` gitignored except `.env.example` which documents variable names only, never values).
- **No fabricated proof**: demo/concept content must be explicitly labeled; metrics only with evidence (Spec §19).
- **No speculative infrastructure** for theoretical future scale; dependencies only with a concrete current benefit.

## Chosen patterns

| Area            | Decision                                                                          | Why                                                                                             | Revisit when                           |
| --------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------- |
| Framework       | Astro + TypeScript                                                                | Content-heavy marketing site; static generation; minimal JS; selective interactivity (Spec §59) | A real requirement demands SSR/ISR     |
| Styling         | Tailwind CSS                                                                      | Accepted bootstrap override; system is RTL/Persian-first                                        | Repository evidence proves it wrong    |
| Interactivity   | Framework-free TypeScript and small inline scripts                                | Minimize client work                                                                            | New interactive requirements           |
| Project inquiry | Static brief, clipboard enhancement                                               | Works without JS                                                                                | New qualification requirements         |
| Analytics       | No tracking script loaded                                                         | No active destination                                                                           | Approved analytics plan                |
| Content         | Astro Content Collections (Markdown) for case studies when content exists         | No CMS until editing needs justify it (Spec §59)                                                | Editing needs arise                    |
| Theme           | CSS custom properties per light/dark palette; system default + persisted override | Accepted bootstrap prompt requirement; inline early script avoids the wrong-theme flash         | design pass defines the full token set |

## Explicitly rejected complexity

- SSR/ISR application rendering; client frameworks; GraphQL; microservices; Redis/message queues/WebSockets; Kubernetes; complex client state; heavy animation libraries; headless CMS; multi-tenant SaaS; custom dashboards; user accounts/auth (Spec §60).

## Operational baseline

- Configuration: see .env.example.
- Data: conversations stay in the selected channel.
- Logging/monitoring: GitHub Actions run logs only.
- Rollback: revert the commit on `main`; the workflow rebuilds and redeploys. GitHub Pages keeps the previous artifact until the new deployment completes.
