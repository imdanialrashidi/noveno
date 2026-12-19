# Product Contract — Noveno Website

Durable source of truth for what the public site must do. Business references:
`docs/Noveno-DNA-v3.0-FA.md`, `docs/Noveno-Pricing-USD-IRR-FA.md`, and
`docs/Noveno-Legal-and-Deal-Desk-FA.md`. Private costs, margins, negotiation
rules, and legal strategy stay out of public content.

## Users and problem

- Primary users: owners and decision-makers of Persian-speaking education
  businesses, industrial manufacturers/distributors doing B2B, and other
  established businesses with a reachable decision-maker and real budget.
- Secondary users: e-commerce operators, service businesses with a lead-path
  problem, and marketing agencies needing reliable technical delivery capacity.
- Context: Persian-first, RTL, mobile-first, often on unreliable Iranian
  connectivity. The decision-maker wants a credible specialist, not a generic
  web agency.
- Problem: many businesses have outgrown manual spreadsheets, messaging apps,
  and disconnected tools. They need a software studio that can define the
  smallest useful stage, build it, test it, and hand it over maintainably.

## Positioning

Noveno is an independent, founder-led software studio. It builds custom web
and mobile software, education/subscription platforms, industrial and B2B
systems, e-commerce and automation, customer-acquisition systems, agency
white-label delivery, and ongoing product support.

Priority markets: education and industrial/B2B. The homepage and `/services`
must make this clear in the first screen and route visitors to dedicated pages
that state the problem, deliverables, related evidence, price expectations,
and next action.

## MVP outcome

- Measurable outcome: **qualified project inquiries** through `/audit`.
- Primary path: understand the studio → inspect a relevant market/service page
  and real work → see transparent base pricing and engagement model → submit a
  project inquiry or use direct contact.
- Riskiest assumption: a high-intent visitor will complete the longer
  qualification form rather than call/message. _Assumed, not yet validated._
- Smallest experiment: launch, then review inquiry quality, completion rate, and
  direct-contact fallback use manually from provider-accepted emails.

## Must-have user flows

1. **Project inquiry:** homepage/service/work/pricing → `/audit` (prefilled
   service when deep-linked) → browser validation → one Web3Forms POST with a
   stable submission id → provider-confirmed acceptance → `/audit/thank-you`.
   Provider acceptance is not the same as inbox delivery; the UI says so.
2. **Direct contact fallback:** phone, WhatsApp, Telegram, email, and Instagram
   remain reachable in the header/footer or contact page.
3. **Proof journey:** `/work` prioritizes Fast English and Kidotalks, separates
   client engagements from independent products, and labels concepts.
4. **Commercial pages:** `/services` hub + dedicated service pages cover
   education, industrial/B2B, custom software, e-commerce/automation,
   acquisition, agency partnership, and maintenance.
5. **Pricing:** `/pricing` owns the full USD base-price catalogue with optional,
   validated, clearly labelled toman equivalents; service pages show relevant
   price expectations without duplicating the full catalogue.

## Non-goals

- No CMS, client portal, accounts, authentication, backend, or custom CRM.
- No client UI framework, no speculative infrastructure, no analytics vendor.
- No invented clients, testimonials, team, revenue, statistics, certifications,
  or project history; no guarantee language.
- No internal financial calculations, margins, negotiation strategy, private
  contact/legal notes, or unpublished business data on public pages.
- No real leads or external messages in verification.

## Acceptance criteria

- [ ] First viewport names what Noveno builds, who it serves, credibility
      evidence, and one primary action; readable on mobile and desktop.
- [ ] Every priority market reaches a dedicated page with problem, solution,
      deliverables, related work, price expectations, and next action.
- [ ] Portfolio labels distinguish client work from independent products; case
      studies describe context, role, delivered capabilities, and honest
      outcome status without fabricated metrics.
- [ ] Pricing is centralized, USD-based, and optionally shows toman from a
      valid/fresh build-time rate; missing, invalid, and stale rates never show
      a conversion.
- [ ] Inquiry form captures contact/business, service, scope, budget range,
      timeline, and need; supports Persian/Latin digits; has accessible
      validation, draft recovery, duplicate-click protection, truthful failure
      states, and no PII in URLs/logs/analytics.
- [ ] Public routes remain Persian, RTL, static, crawlable, canonical,
      sitemap-complete, with structured data and social metadata.
- [ ] WCAG 2.2 AA target holds for keyboard, focus, forms, contrast, reflow,
      reduced motion, and both themes.
- [ ] Static deployment and existing URLs are preserved; redirects/fallback
      links are compatible.
- [ ] Measured performance targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1
      (lab), with Lighthouse target 100 on mobile and desktop representative
      runs; distinguish lab from field data.

## Security, privacy, and compliance constraints

- Lead data (name, phone, email, business info, project details, attribution)
  is personal and business-sensitive; never expose it in URLs, logs, analytics,
  or public artifacts.
- Web3Forms access key is public by design. Browser validation is UX, not a
  server trust boundary; the hidden honeypot and human review are the abuse
  mitigations.
- The form posts once per explicit user action; a manual retry reuses the
  stable submission id so duplicate emails can be recognized.
- Privacy page states what is collected, why, how it is delivered, retention
  dependency on email/Web3Forms, and correction/deletion path.
- Pricing display must not present stale FX as current or expose internal costs
  or margins.

## Performance and UX budgets

- Static Astro output, minimal client JS, self-hosted fonts, hashed local
  images, no required third-party page-load script.
- Supported baseline: modern mobile browsers, Persian RTL, light/dark themes,
  Iranian network conditions.
- Core Web Vitals targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75; lab
  budgets recorded in the 2026-12 exec plan and README.
- Accessibility target: WCAG 2.2 AA.

## Measurement and operations

- Primary event: `audit_submitted` after provider-confirmed acceptance.
- There is no analytics ingest endpoint; attribution rides with the lead email.
- Operational review: founder reviews provider-accepted emails manually;
  duplicate detection uses `submission_id`.

## Open decisions

- Whether to add a real analytics destination later.
- Whether paid discovery or package pricing needs adjustment based on inquiry
  quality; current public values come from the pricing reference.
