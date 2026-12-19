# Product Roadmap — Noveno Website

Product-level path from idea to production. Multi-session execution state lives
in `docs/exec-plans/active/`. Business direction comes from the 2026-12 DNA,
pricing, and legal/deal-desk reference documents.

## Outcome and boundaries

- Product outcome: a Persian-first, RTL, static website that presents Noveno as
  an independent software studio and generates qualified project inquiries.
- Priority commercial focus: education/subscription platforms and industrial/B2B
  systems, with custom software, e-commerce/automation, acquisition systems,
  agency partnerships, and maintenance as active secondary lines.
- Non-goals: no client framework, backend, CMS, database, analytics vendor,
  fabricated proof, or public internal financial/negotiation material.
- Current stage (2026-12): studio repositioning, service architecture,
  portfolio credibility, USD/IRR pricing, and project inquiry pass implemented
  locally; awaiting final verification/review and founder provisioning.

## Evidence ledger

| Claim or assumption                                   | Status                                     | Evidence                                                   | Next test / decision                         |
| ----------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------- | -------------------------------------------- |
| Positioning as software studio for education/industry | accepted from founder request and DNA v3.0 | 2026-12 request; `docs/Noveno-DNA-v3.0-FA.md`              | Monitor inquiry quality                      |
| Public base prices from pricing reference             | confirmed                                  | `docs/Noveno-Pricing-USD-IRR-FA.md`; `src/data/pricing.ts` | Review after real inquiries                  |
| Static Astro + Web3Forms email delivery               | confirmed                                  | `docs/ARCHITECTURE.md`; tests                              | Keep until a real lead pipeline is demanded  |
| USD base + optional toman equivalent                  | confirmed                                  | `src/data/pricing.ts`; env config in `.env.example`        | Configure a fresh rate at deployment/rebuild |
| Longer qualification form converts                    | assumed                                    | none yet                                                   | Measure completion/quality after launch      |
| Real-product previews support credibility             | assumed                                    | existing work screenshots; `/work`                         | Gather feedback from sales conversations     |

## Stage gates

### 0. Discovery proof ✔ DONE

- Target buyers, painful problems, priority markets and commercial reference
  documents are recorded in `docs/PRODUCT.md` and the 2026-12 exec plan.

### 1. Experience direction ✔ DONE

- Visual contract: adapt the accepted 2026 palette/typography/brand artwork to
  the 2026-12 studio direction (`docs/DESIGN.md` §0.1).
- Exit evidence: rendered homepage/service/work/inquiry screens reviewed at
  representative widths.

### 2. Walking skeleton ✔ DONE

- Static Astro shell, Persian RTL, theme, navigation, build and test commands.
- Exit evidence: `npm run build`, `npm run check`, focused tests.

### 3. Vertical MVP ✔ DONE in code (verification in progress)

- Scope: homepage, services hub + seven service pages, work, case studies,
  pricing, process, about, audit, thank-you, contact, blog, privacy, terms.
- Exit evidence: every route builds, links resolve, sitemap covers routes,
  mocked inquiry journey passes, browser checks recorded in the 2026-12 plan.

### 4. Internal alpha / launch gate

- Scope: founder configures `PUBLIC_WEB3FORMS_ACCESS_KEY`, optional pricing env,
  `PUBLIC_APP_URL`; runs one preview smoke with a synthetic test lead and checks
  actual inbox delivery separately from provider acceptance.
- Rollback: redeploy previous commit; no data migration.

### 5. Learning loop

- Review actual inquiries monthly: fit, service demand, objections, pricing
  response, and whether the longer form is a friction point.
- Update `src/data/services.ts` and pricing only from evidence.

## Critical path and risks

| Risk / dependency                           | Control / experiment                                                           | Owner          |
| ------------------------------------------- | ------------------------------------------------------------------------------ | -------------- |
| Longer inquiry form reduces completion      | Keep optional fields minimal; save draft; measure                              | founder        |
| Stale FX rate shown as current              | 7-day validity window; USD remains primary; rebuild with fresh env             | founder        |
| Email provider acceptance vs inbox delivery | Thank-you copy states distinction; verify one synthetic provider run at launch | founder        |
| Iranian connectivity                        | Inline critical CSS/JS, self-hosted fonts, no third-party page script          | engineering    |
| Unverified claim drift                      | Content tests + review; no invented results                                    | founder/review |

## Next step

- Complete full gate, browser verification, performance measurement, independent
  review, and founder provisioning listed in the 2026-12 exec plan.
