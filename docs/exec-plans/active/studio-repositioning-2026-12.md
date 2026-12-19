# Studio Repositioning and Conversion Pass — 2026-12

Status: active
Updated: 2026-12-20
Type: complex repositioning, content, pricing, form and quality work

## Goal

Turn the public site from a single-offer lead-generation site into a credible
software studio for Persian-speaking business owners, while preserving the
Astro static architecture, working Web3Forms delivery, existing URLs, brand
assets and the founder's uncommitted portfolio/documentation updates.

Priority markets: education/subscription products and industrial/B2B systems.
Secondary lines: custom software, e-commerce/automation, acquisition systems,
agency partnerships and maintenance.

## Non-goals

- No client framework, SSR, backend, database, CMS or analytics vendor.
- No invented clients, testimonials, metrics, revenue, team, credentials or outcomes.
- No internal costs, margins, negotiation policy, legal strategy or private business data on the public site.
- No real leads/messages sent during verification.
- No commit, push, deploy or production changes.

## Acceptance contract

- [ ] Homepage first screen names what Noveno builds, who it serves, why it is credible and one primary action; one coherent visual system in light/dark at 320–1920 px.
- [ ] `/services` plus dedicated pages for education, industrial/B2B, custom software, e-commerce/automation, acquisition, agency partnership and maintenance each state problem, deliverables, evidence, price expectation and next action.
- [ ] Portfolio leads with Fast English and Kidotalks, distinguishes client work from independent products, and case studies state context, role, delivered capabilities and honest outcome status without invented results.
- [ ] Pricing is centralized in one typed module, USD-based, optionally displays clearly labelled toman equivalents from a validated build-time rate and date, and hides missing/invalid/stale rates.
- [ ] Inquiry captures contact, business, service, scope, budget, timeline and need; supports Persian/Latin digits; preserves draft; shows actionable errors; prevents double submits; never reports success before provider acceptance; uses synthetic/mocked delivery in verification.
- [ ] Public pages pass typecheck, build, tests, canonical/sitemap/structured-data checks, WCAG 2.2 AA review, and light/dark mobile/desktop browser checks.
- [ ] Performance baseline is not regressed; Lighthouse targets 100 on representative mobile/desktop runs; LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (lab).
- [ ] Final integrated diff is reviewed, findings repaired within the two-round limit, and the Persian final report separates verification from review verdicts and lists unverified assumptions/configuration.

## Baseline (before changes)

- Repo root `/home/danial/Documents/GitHub/noveno`, branch `main`, revision `c08fdfeea376057043636e17deadf41ef31996b3`.
- Working tree already contained founder changes: refreshed Kidotalks/Fast English previews and OG cards, removal of `/work/php-ielts-house` and its assets, new business reference documents, workflow/doc policy updates. Preserved and not reverted.
- `npm run build` passed (26 pages).
- Baseline Lighthouse (local `astro preview` on `127.0.0.1:4321`, lab only):
  - mobile: Performance 99, Accessibility 100, Best Practices 100, SEO 100; LCP 0.8s, CLS 0, TBT 110ms.
  - desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100; LCP 0.2s, CLS 0.006, TBT 0ms.
- Existing issues observed: site positioning and copy focus only on acquisition for service businesses; no market/service pages; portfolio outcome stamps repetitive; pricing is stale toman-only and not centralized for FX; inquiry asks old acquisition-only questions and auto-retries delivery; privacy copy does not match current form; no USD-based pricing; docs stale against new business references.

## Decisions

- Keep `/audit` URL and primary CTA route; relabel CTA as “شروع پروژه” and the page as a project inquiry.
- Keep existing visual palette, Estedad/Vazirmatn fonts, logo/wordmark and signal-field artwork; simplify composition and remove decorative/repetitive blocks.
- Central pricing data in `src/data/pricing.ts`; public package values come from `docs/Noveno-Pricing-USD-IRR-FA.md`; internal costs/margins stay out.
- Exchange rate is optional build-time configuration (`PUBLIC_USD_IRR_RATE` = current IRR per USD, `PUBLIC_USD_IRR_RATE_DATE` = YYYY-MM-DD, optional source). IRR equivalent is shown only when the rate is valid and the date is within 7 days of build; otherwise only USD is shown.
- Inquiry delivery remains browser → Web3Forms with one explicit POST per user submission (manual retry reuses the stable submission id), avoiding automatic duplicate delivery.
- No extra dependencies or runtime services; verification assets stay under `.artifacts/`.

## Milestone checkpoints

1. Positioning/visual identity + docs contract update. Verify build/typecheck and rendered homepage at desktop/mobile.
2. Services hub + dedicated market/service pages and navigation/footer links. Verify every route, unique metadata, sitemap.
3. Portfolio labels/case-study content and work ordering. Verify content tests and rendered work routes.
4. Central pricing module + FX validation + pricing page; rebuilt inquiry contract/form + delivery tests. Verify unit tests and mocked browser journey.
5. SEO/accessibility/performance/content/legal cleanup and regression tests. Verify full gate.
6. Integrated browser/visual/Lighthouse verification, independent review, repairs, Persian report.

## Evidence log

- 2026-12-20 baseline build passed; baseline Lighthouse JSON stored in `.artifacts/baseline/lh-home-{mobile,desktop}.json`.

## Risks and recovery

- High-risk surfaces: pricing conversion and lead delivery. Recovery is local revert of scoped file changes; no data migration.
- Iranian connectivity: keep static/inlined critical assets, self-hosted fonts, no new runtime requests.
- Unverified assumptions: conversion impact, real-user CWV, client permission for any new public claims; no new claims are added without source.

## Progress checkpoint — 2026-12-20

Completed in the working tree (local only, no commit/push/deploy):

- Homepage repositioned; nav/footer aligned; studio copy, focus markets, featured Fast English/Kidotalks proof, founder/working principles, pricing teaser, blog index, FAQ.
- Services hub + dedicated pages: education, industrial, custom-software, ecommerce-automation, acquisition, agency, maintenance. Each has problem, deliverables, related work, package pricing, steps, FAQ, Service/FAQ/Breadcrumb JSON-LD.
- Portfolio: Fast English and Kidotalks featured first; client vs independent engagement labels; schema fields (`engagement`, `role`, `technical`, `liveUrl`); case-study template shows role, technical decisions and concrete status; old repetitive uncertainty stamps removed; limitations replaced with real process notes.
- Pricing: public USD base catalogue centralised in `src/data/pricing.ts`; optional toman display via build-time `PUBLIC_USD_IRR_RATE`/`_DATE`/`_SOURCE`, valid for 7 Tehran calendar days; stale/invalid/missing hidden; internal cost/margin terms absent; CI passes the three repository variables.
- Inquiry: new fields for contact/business, service, scope, budget range, timeline, details; service deep-link preselection; Persian/Latin digits; required-field error copy; one explicit POST per click; manual retry keeps `submission_id` and increments `delivery_attempt`; provider acceptance wording on thank-you; privacy/terms updated.
- SEO/visual: unique titles/descriptions/canonicals, updated sitemap (31 URLs incl. 7 service pages), new OG master cards (home/about/work), brand assets/palette/fonts retained, em-dash cleanup on changed public copy and legacy blog punctuation.
- Tests: `npm test` 147 pass earlier; then pricing referential integrity added (rerun pending). `bash scripts/verify.sh` passed before the last blog/typography additions (rerun pending).

Observed evidence:

- `npm run check`: 105 files, 0 errors (before final minor edits; rerun pending).
- Axe via `agent-browser a11y --tags wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa`: 0 violations on 20 routes (/, /services, 7 service pages, /pricing, /work, 2 case studies, /audit, /about, /process, /contact, /blog, /privacy, /terms) after FAQ visibility fix; one `color-contrast` incomplete per page on grid pseudo-element background (manual token contrast documented in DESIGN §6).
- Overflow check: 0 horizontal overflow across 12 routes × widths 320/360/390/430/768/1024/1280/1440/1920.
- Browser mock journey (local dev + local mock server, no real leads): empty submit blocks delivery and focuses `name`; valid synthetic submit → provider `{success:true}` → `/audit/thank-you`; 500 failure keeps URL/draft and offers retry; retry sends second attempt with same submission id; repeated 3× click produced 1 request; mobile menu Escape close and theme toggle verified; production build with mock env submitted once and normalized Persian phone.
- Lighthouse (default local preview, simulated throttling, lab): home mobile 100/100/100/100 (LCP 0.8s, CLS 0.001, TBT 40ms); home desktop 100/100/100/100 (LCP 0.2s, CLS 0, TBT 0ms); /pricing, /services, /audit, /work mobile all 100 in all four categories (LCP 0.8s, TBT 20–30ms, CLS ≤0.01). These are lab measurements, not field CWV; INP field data is unproven.
- FX configured build (rate 2,910,000 IRR/USD, date 2026-12-20): rendered `۲۶٬۱۹۰٬۰۰۰ تومان` for $90 and `۱۲۲٬۲۲۰٬۰۰۰ تا ۲۵۶٬۰۸۰٬۰۰۰ تومان` for $420–880, labelled with rate/date/source; stale date produced zero toman output.

Repairs so far: self-review repair round 1 (FAQ visibility + CTA reveal accessibility, missing business-name error copy, footer/breadcrumb target sizing, typo fixes). Independent review pending.

Next verification: collect reviewer findings, repair in-scope, rerun `npm run format:check`, `bash scripts/verify.sh`, final axe/Lighthouse, then finalize report.

## Final local verification snapshot

- `npm run format:check`: passed.
- `bash scripts/verify.sh`: passed (148 tests, 0 failures) on the current default build; `dist/` rebuilt with no Web3Forms key or pricing env.
- `npm run check`: 0 errors.
- Production routes: all public routes returned HTTP 200 on `astro preview`; sitemap 31 URLs; built pages 33 (incl. 404/thank-you).
- Final axe run on production preview (`wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa`): 0 violations on `/`, `/services`, `/services/education`, `/pricing`, `/audit`, `/work/kidotalks`; one contrast `incomplete` per page due the hero/grid pseudo-element background (computed token pairs documented in DESIGN §6).
- Final Lighthouse (default local preview, lab):
  - home mobile: 100/100/100/100; LCP 0.8s, CLS 0.001, TBT 60ms.
  - home desktop: 100/100/100/100; LCP 0.2s, CLS 0, TBT 0ms.
  - pricing mobile: initial run 99 (TBT 110ms), then three repeats 100/100/100/100 with TBT 90/80/60ms; observed variation is lab noise across runs.
  - audit mobile: 100/100/100/100; LCP 0.8s, CLS 0.001, TBT 80ms.
  - work/services mobile earlier runs: 100 all categories; LCP 0.8s, CLS ≤0.01, TBT 20–30ms.
- Built bundle sizes (gzip): home HTML 32.1 KB incl. CSS 11.9 KB and inline JS 3.4 KB; audit inline JS 9.4 KB; pricing/services content pages inline JS 3.4 KB. All under the 15 KB JS budget.
- Screenshots: `.artifacts/final/home-desktop.png`, `.artifacts/final/home-mobile.png`, `.artifacts/final/pricing-desktop.png`, `.artifacts/final/pricing-fx-desktop.png`, `.artifacts/final/audit-mobile.png`, `.artifacts/final/work-desktop-1440.png`. Baseline references remain in `.artifacts/baseline/`.

Remaining before closure: independent reviewer result and any in-scope repairs; final gate/axe/Lighthouse after those repairs; stop local dev/mock/preview jobs; final Persian report.

No commit, push, deploy, production data change, or real lead/message was performed.

## Independent review and closure

- Independent read-only reviewer (`reviewer` subagent) verdict round 1: **changes required** — no blocker; 2 major, 3 minor findings: optional email/website bypassed validation; overclaim of delivery experience on About; work CTAs hard-coded `custom_software`; stale contact copy; README directory/delivery map stale.
- Repair round 1 (all 5 findings fixed):
  1. `validateStep` validates every journey field (optional fields too when present) and focuses the first invalid field; regression test for invalid optional email added.
  2. About focus copy now grounds experience in education/storefront work and describes industrial/B2B as a limited validation stage.
  3. Work schema/content gained `service`; work-detail CTA uses it; tests cover Kidotalks, Elsa Hamrah and Gym Log mappings.
  4. Contact next-step copy now refers to problem, scope and project status.
  5. README directory map, data modules, delivery model and tree state updated.
- Independent re-review verdict: **ready** — all five resolved; no new blocker/major. Reviewer noted a missing regression assertion for finding 3; it was added afterward and the full suite passes.
- Self-review additionally: deferred/batched font loader (`scripts/inline-critical.mjs`) so fonts load after page load and are added to the font set in one batch; verified fonts apply (`Estedad`/`Vazirmatn` loaded) and mobile lab TBT stabilized (0–40 ms across three home runs, CLS 0). Final `npm run format:check` passed; `bash scripts/verify.sh` passed with **150 tests, 0 failures**; `git diff --check` clean.
- Final Lighthouse (lab, local preview, default build): home mobile 100/100/100/100 on three consecutive runs after font change (TBT 0/10/40 ms, LCP 0.8/0.8/0.9 s, CLS 0); home desktop 100/100/100/100 (LCP 0.2 s, TBT 0 ms); pricing mobile 100/100/100/100 (repeats 100; one pre-repeat run 99 due lab TBT 110 ms); services mobile repeats 100/100/100/100 (one run 99); audit mobile 100/100/100/100; work mobile 100/100/100/100 (CLS 0.011). Score variation is lab noise; field CWV/INP remain unproven.
- Final axe (production preview) on changed pages: 0 violations; one color-contrast `incomplete` due grid pseudo-element background. Manual keyboard checks: skip link first, invalid submit focuses `name`, menu Escape/focus, theme persistence.
- Candidate: working tree at base `c08fdfeea376057043636e17deadf41ef31996b3` plus local changes; no commit, push, deploy, production data change, or real lead sent.
- Remaining risks/limitations: longer inquiry form is an unvalidated conversion assumption; field Core Web Vitals not collected; privacy/legal copy is plain-language and not a substitute for case-specific legal review; live Web3Forms inbox delivery requires founder provisioning and a synthetic preview smoke; toman display requires setting repository variables and rebuilding with a fresh date; one axe contrast check is incomplete due pseudo-element grid background and was manually reviewed against DESIGN §6 tokens.

Status: verification complete; independent review **ready**; delivery local only.
