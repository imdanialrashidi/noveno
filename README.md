# Noveno (نوونو) — Production Website

The production website for **Noveno**, an independent founder-led software studio for Persian-speaking business owners. Priority markets are education/subscription products and industrial/B2B systems; the site also covers custom software, e-commerce/automation, acquisition systems, agency partnerships, and maintenance. Primary conversion: **qualified project inquiries** through `/audit`.

**Visual direction (2026-12 studio pass):** no contextual stock photography. The site is built from the recognizable Noveno signal-field artwork, **real product screenshots**, **editorial typography**, and restrained brand geometry (`docs/DESIGN.md` §0.1). Prior positioning and pricing rules are superseded where §0.1 says so.

---

## Quick start

```bash
npm install          # install dependencies (Node.js ≥ 22.19; .node-version pins 22.23.2)
npm run dev          # local dev server (http://localhost:4321)
npm run check        # astro check (types + content schema validation)
npm run build        # production build → dist/
npm run preview      # serve the built site locally
npm test             # project test suite (node --test tests/*.test.mjs)
bash scripts/verify.sh   # canonical full gate (workflow checks + build + project contract + tests)
```

Environment variables are **names only** in `.env.example` — copy it to `.env` for local development and fill values; real values live in the GitHub Actions repository variables, never in the repository:

| Variable                      | Purpose                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------- |
| `PUBLIC_APP_URL`              | Canonical site URL for metadata/SEO                                          |
| `PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key (lead delivery — the sole lead destination)             |
| `PUBLIC_WEB3FORMS_URL`        | Optional Web3Forms endpoint override (local testing)                         |
| `PUBLIC_USD_IRR_RATE`         | Optional current IRR per USD (sell side) for toman display; valid for 7 days |
| `PUBLIC_USD_IRR_RATE_DATE`    | Calendar date of that rate, `YYYY-MM-DD` (Tehran day)                        |
| `PUBLIC_USD_IRR_RATE_SOURCE`  | Optional human-readable source label for the displayed rate                  |

> The audit form needs `PUBLIC_WEB3FORMS_ACCESS_KEY` to submit; without it the form validates locally and shows the honest «not available» fallback with direct-contact options. The browser posts the lead straight to Web3Forms — GitHub Pages is static, so there is no server boundary, no Turnstile secret, and no `/api/*` runtime. Abuse protection is the hidden honeypot plus Web3Forms' own spam filtering. There is **no database**: leads are delivered as email and nothing is durably stored by this site.

## Deployment

The static site deploys to **GitHub Pages** from `main`: `.github/workflows/quality.yml` runs the full gate, then uploads `dist/` and deploys it. Repository setup:

1. **Settings → Pages → Source: GitHub Actions**.
2. Custom domain `noveno.ir` (DNS already points the domain and `www` at GitHub Pages).
3. **Settings → Secrets and variables → Actions → Variables**: `PUBLIC_WEB3FORMS_ACCESS_KEY` (public build value only). `PUBLIC_APP_URL` is pinned to `https://noveno.ir` in the workflow.
4. **Settings → Pages → Enforce HTTPS** (the custom domain certificate is managed by GitHub).

Everything the site needs runs in the browser: validation, Web3Forms delivery, and the `/insights/*` → `/blog/*` visitor redirect on the built `404.html`. GitHub Pages cannot set response headers or 301s, so there is no CSP/HSTS file in the repo and no `_headers`/`_redirects`. The `public/robots.txt` + build-time `sitemap.xml` cover discovery.

The canonical gate remains `bash scripts/verify.sh`; it runs before every Pages deploy.

---

## Repository state

The repository is the **Noveno production website project**: Slice 1 (flagship site — Astro app, all public routes), **Slice 2 (acquisition flow + production integration — `/audit`, `/audit/thank-you`, Web3Forms email delivery, SEO/production artifacts)**, the **2026-08-14 founder-directed visual redesign** (image-led editorial system, contact-channel icon set), the **2026-09 product-led pass** (photography retired → product UI/typography/geometry; `/blog` Markdown publishing system with per-page social cards, build-time sitemap, motion system, About philosophy page, audit experience refinement), the **2026-10 brand pass** (hero becomes original signal-field brand artwork; Insights renamed to وبلاگ with `/insights` → `/blog` visitor redirects) and the **2026-10 email-only architecture** (Supabase removed entirely; the browser posts the sanitized lead straight to Web3Forms, which is the sole lead destination and the true success gate), and the **2026-10 static-only migration** (Cloudflare runtime, Turnstile, `_headers`/`_redirects`, and the dead events endpoint removed; everything deploys to GitHub Pages), and the **2026-12 studio pass** (software-studio positioning, seven service pages, client/independent portfolio labels, USD base pricing with optional validated toman display, expanded project inquiry with single-POST delivery) are present in the tree; launch awaits the Web3Forms access key and optional pricing variables in Actions settings (`docs/ops/setup-checklist.md`).

## Source of truth

| Document                                | Purpose                                                                                                                                              |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/Noveno-DNA-v3.0-FA.md`            | Business identity, markets, services and studio operating model (internal reference)                                                                 |
| `docs/Noveno-Pricing-USD-IRR-FA.md`     | Internal pricing reference and USD/IRR policy (public base prices only on site)                                                                      |
| `docs/Noveno-Legal-and-Deal-Desk-FA.md` | Internal legal/deal-desk reference; not public content                                                                                               |
| `docs/PRODUCT.md`                       | Product contract (users, outcome, flows, acceptance)                                                                                                 |
| `docs/ARCHITECTURE.md`                  | Accepted technical direction and invariants                                                                                                          |
| `docs/DESIGN.md`                        | Accepted visual contract (image-led editorial thesis, tokens, themes, media rules)                                                                   |
| `docs/IMAGERY.md`                       | Image asset registry (sources, licenses, processing)                                                                                                 |
| `docs/PLAN.md`                          | Roadmap, stage gates, deferred decisions                                                                                                             |
| `docs/QUALITY.md`                       | Evaluator-facing quality contract, review policy + project invariants                                                                                |
| `docs/WORKFLOW.md`                      | Agent execution model: DSH skills, routing, verification, review, delivery                                                                           |
| `docs/HARNESS.md`                       | Execution mechanics: DSH tools, context, recovery, delivery                                                                                          |
| `.dsh/skills/`                          | DSH-discovered project procedures (`/quick-fix`, `/spec`, `/build`, `/verify`, `/review`, `/test-design`, `/production`, `/ship`, and domain skills) |
| `docs/BLOG.md`                          | **Founder publishing guide for the Blog** (Markdown workflow, content policy, automation; `/insights` → `/blog` route history)                       |
| `branding_assests/`                     | Brand assets — reuse these; do not recreate the logo                                                                                                 |

## Tech stack

- **Astro 7 + TypeScript**, statically rendered. Output deploys to **GitHub Pages** with no server runtime. No SSR.
- **No client UI framework** (no React/Vue/Svelte); interactivity via Astro components and small framework-free TypeScript modules (`src/scripts/`).
- **One request per page:** `postbuild` (`scripts/inline-critical.mjs`) inlines the stylesheet and module scripts into every built HTML and drops the font preload, so a page renders even when a network stalls subresource requests to the domain (observed on some Iranian ISPs). Page images and the webfonts are served from jsDelivr, pinned to the deployed commit (`GITHUB_SHA`), because those same requests also stall on the custom domain; the JS font loader aborts after 2.5 s so a slow font can never keep the page loading.
- **No backend/auth/CMS/CRM/client portal.** The audit form validates in the browser and posts the sanitized lead to **Web3Forms**; the journey completes only when Web3Forms confirms acceptance. Abuse protection is the hidden honeypot + Web3Forms spam filtering (a static host has no server-side trust boundary). **No database** — nothing is durably stored by the site.
- Analytics: the event queue exists but has no ingest endpoint on GitHub Pages (`EVENT_URL` is empty, so nothing leaves the browser). UTM/referrer/landing-page attribution rides in the Web3Forms lead email, not a database.
- **Persian-first, RTL-first**; light + dark themes (system default, persisted override, no theme flash); Estedad + Vazirmatn self-hosted fonts; token system in `src/styles/global.css`.
- **Fonts:** the shipped woff2 files under `public/fonts/` are the source of truth (declared via hand-written `@font-face` in `src/styles/global.css`, DESIGN §5.4). The `@fontsource-variable/*` devDependencies exist only as the licensed extraction source for replacing those files — a font change is a deliberate file replacement (rename to bump the immutable cache), not a dependency bump.

**Directory map**

```
src/
├── components/
│   ├── brand/           HeroArtwork.astro, Logo.astro (signal-field artwork, wordmark) — src/components/brand/
│   ├── business/        WorkCard.astro, ConceptPreview.astro, NextStepsRail.astro, PriceRow.astro, PriceTag.astro, ServicePage.astro, StepperLine.astro
│   ├── layout/          Header.astro, MobileMenu.astro, Footer.astro, PageHero.astro, SectionHeader.astro, CTASection.astro, ThemeToggle.astro, nav.ts
│   └── ui/              ArrowLink.astro, Button.astro, ChannelLink.astro, FAQItem.astro, FormField.astro, Icon.astro, Metric.astro, MultiSelect.astro, ProofTag.astro, Select.astro, TextLink.astro
├── content/
│   ├── blog/            articles (Markdown, draft-gated) — draft-sample.md fixture
│   └── work/            work items (Markdown, draft-gated) — 7 real + draft-sample fixture
├── content.config.ts    collections + honesty contract (work union + blog schema)
├── data/
│   ├── audit.ts         audit barrel; JOURNEY_FIELDS and validator re-exports
│   ├── audit-journey.ts field definitions, Persian error copy, payload shaping
│   ├── lead-contract.ts shared service/scope/budget options, limits, validation, safe labels
│   ├── pricing.ts       public USD package catalogue + optional validated toman display
│   ├── services.ts      seven dedicated service-page definitions
│   ├── service-catalog.ts shared service ids and labels
│   ├── blog.ts          blog helpers (isPublished, sortByDate, neighbours, relatedEntries) — src/data/blog.ts
│   ├── site.ts          nav, contact, positioning, FAQ, toFaDigits, jalaliYear (Asia/Tehran)
│   └── work-previews.ts preview metadata per work id (imageUrl via manifest)
├── generated/
│   └── image-manifest.ts (regenerated by prebuild — logical → hashed URLs)
├── layouts/
│   ├── BaseLayout.astro html shell, fonts, meta, theme, analytics, hero preload (fetchpriority)
│   └── PageLayout.astro shell + header/footer + skip link (forwards og + font priority)
├── pages/
│   ├── index.astro, about/services/pricing/process/contact/privacy/terms.astro, 404.astro
│   ├── services/[slug].astro   seven market/service pages (education, industrial, custom-software, ecommerce-automation, acquisition, agency, maintenance)
│   ├── work/index.astro, work/[slug].astro
│   ├── blog/index.astro, blog/[slug].astro
│   ├── audit.astro, audit/thank-you.astro
│   └── rss.xml.ts       RSS feed (draft-gated)
├── scripts/
│   ├── analytics.ts     attribution capture (first-page-wins), event queue, sendBeacon fallback
│   ├── audit/           index.ts (state machine + submit), draft.ts (draft + attribution clamp), delivery.ts (one explicit Web3Forms POST per click; manual retry reuses submission_id)
│   ├── audit.ts         barrel re-export (preserves ../scripts/audit import path)
│   ├── menu.ts          mobile menu (open/close, Escape, focus, fallback)
│   ├── motion.ts        reveal, hero stages, parallax, reduced-motion guards
│   ├── theme.ts         theme toggle, persistence, system sync, no-flash
│   └── work-filter.ts   engagement-type filter (query-param hydrated, progressive enhancement)
└── styles/
    └── global.css       tokens, themes, typography, components layer
```

---

# Adding a work item (پروژهها / نمونهکارها)

The `/work` portfolio is fully content-driven: every entry is one markdown file in `src/content/work/`. A new file appears on `/work` (and the homepage work section, if featured) **after** you also register its preview in `src/data/work-previews.ts` and rebuild.

## 1. The honesty contract (read this first)

The site's proof integrity is **mechanically enforced** by the content schema (`src/content.config.ts`) and `tests/content.test.mjs`. Every entry must be one of exactly three types:

| Type         | Tag shown                       | What it may claim                                          | Schema guards                                                                   |
| ------------ | ------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `case-study` | «مطالعه موردی»                  | Real client + real, **verified** results                   | `client.public: true` required; every metric needs `verified: true` + `source`  |
| `project`    | «پروژه»                         | Real implementation, **no outcome claims**                 | `outcome` must be `measuring` or `unknown`; metrics optional but evidence-bound |
| `concept`    | «نمونه نمایشی — سناریوی مفهومی» | Fictional/demo scenario; design goals + proposed KPIs only | `metrics` forbidden; `goals` + `kpis` required; `client.public` must be `false` |

Rules that never change:

- **No fabricated proof.** A metric without a real, citable source cannot pass the schema or the tests.
- **Concepts never carry numbers** — their KPI lines are phrased «KPI پیشنهادی», never «نتیجه».
- **Projects state «نتیجه: در دست اندازهگیری»** until real data exists.
- The site renders these distinctions automatically (tags, outcome markers, dashed-border concept labels) — you only fill the frontmatter honestly.

## 2. Step-by-step

1. **Create the file** — `src/content/work/<slug>.md` (slug = URL path, e.g. `restaurant-acquisition` → `/work/restaurant-acquisition`). Use the matching template below.
   To stage an entry without publishing it (e.g. awaiting client sign-off), set `draft: true` in the frontmatter; it stays out of `/work`, the homepage proof section, and the sitemap until you flip it to false.
2. **Fill the frontmatter honestly** — pick the template for your type and keep every field's meaning intact.
3. **Write the body** — markdown rendered in the detail page at 66ch measure; sections like `## مسئله`, `## آنچه ساخته شد`, `## وضعیت`, `## محدودیت` match the existing entries.
4. **Register the preview** in `src/data/work-previews.ts` (`previewFor(id)`):
   - `type: "project"` / `"case-study"` → real screenshot(s) (see §4) — the page shows your capture, labeled «تصویر واقعی از اجرای این پروژه».
   - `type: "concept"` → pick a mock layout (`"form"` = lead-capture page, `"course"` = course/info page) + a short `scenario` (read aloud by screen readers as the mock's description).
   - **Do not skip this step** — an unregistered id silently falls back to a concept mock, which would mislabel a real project.
5. **Optional: set `featured: true`** for at most one entry — it opens the `/work` list in the large 7/5 row. The homepage proof pair is an explicit editorial choice in `src/pages/index.astro` (`HOMEPAGE_PROOF`), not derived from `featured`.
6. **Update `public/sitemap.xml`** — add the new `/work/<slug>` URL (the SEO contract test fails if a built page is missing from the sitemap, or the sitemap lists an unbuilt page).
7. **Verify** — see §5.

Sorting is automatic: featured first, then by `published_at` (newest first).

## 3. Frontmatter templates (copy-paste)

### Template A — پروژه (real project, no outcome claims)

```markdown
---
type: "project"
title: "نام پروژه"
industry: "حوزه فعالیت"
summary: "دو یا سه جمله: پروژه چیست، برای چه کسی، و نتیجه فعلاً در چه وضعیتی است."
client:
  name: "نام مشتری (یا خود نوونو)"
  public: true
published_at: "2026-08-14"
timeline: "از مرداد ۱۴۰۵ — در حال اجرا"
scope: "محدوده کار"
problem: "مشکل اولیه در یک پاراگراف."
solution: "راه‌حل در یک پاراگراف."
components:
  - "لندینگ"
  - "فرم لید"
  - "ثبت لید"
outcome: "measuring" # یا "unknown" — هرگز عدد وعده داده نمی‌شود
featured: false
metrics: [] # فقط با داده واقعی؛ هر آیتم نیاز به source + verified: true
limitations:
  - "محدودیت تفسیر یا داده."
---

بدنهٔ مارک‌داون: ## مسئله، ## آنچه ساخته شد، ## وضعیت، ## محدودیت
```

### Template B — نمونه نمایشی (concept, demo scenario)

```markdown
---
type: "concept"
title: "نرم‌افزار اختصاصی برای [کسب‌وکار نمونه]"
industry: "حوزه فعالیت"
summary: "سناریوی نمایشی: … اهداف طراحی و KPI پیشنهادی؛ بدون نتیجه اندازه‌گیری‌شده."
client:
  name: "… نمونه — سناریوی مفهومی"
  public: false
published_at: "2026-08-14"
timeline: "مفهوم — بدون اجرا"
scope: "طراحی مفهومی؛ بدون ساخت و اجرا"
problem: "مشکل فرضی سناریو."
solution: "مسیر پیشنهادی سناریو."
components:
  - "لندینگ"
  - "فرم لید"
  - "پیگیری"
goals:
  - "هدف طراحی: …"
  - "هدف طراحی: …"
kpis:
  - "KPI پیشنهادی: …"
  - "KPI پیشنهادی: …"
featured: false
---

این یک **سناریوی مفهومی و نمایشی** است؛ نه پروژه اجراشده و نه مشتری واقعی. …
```

> `metrics` در concept **ممنوع** است؛ `goals` و `kpis` الزامیاند. مشتری مفهوم همیشه `public: false`.

### Template C — مطالعه موردی (case study, real verified results)

Only publish this when you have **a real client who agrees to be public** and **verified data with a source**:

```markdown
---
type: "case-study"
title: "نام مطالعه"
industry: "حوزه فعالیت"
summary: "خلاصه: مسئله، کار، نتیجه کلیدی."
client:
  name: "نام مشتری واقعی"
  public: true
published_at: "2026-08-14"
timeline: "بازه اجرا"
scope: "محدوده کار"
problem: "مشکل اولیه."
solution: "راه‌حل."
components:
  - "لندینگ"
  - "فرم لید"
metrics:
  - name: "نام شاخص"
    value: "۱۲۳"
    unit: "درصد"
    period: "مرداد تا شهریور ۱۴۰۵"
    baseline: "مقدار قبل از تغییر"
    source: "منبع داده (داشبورد/گزارش)"
    verified: true
    note: "محدودیت تفسیر این عدد"
featured: false
limitations:
  - "محدودیت‌های تفسیر."
---

بدنه مارک‌داون: ## مسئله، ## آنچه ساخته شد، ## نتیجه، ## محدودیت
```

Every metric **must** carry `source` and `verified: true` — the schema rejects anything else. The detail page renders each metric with its source and limitation footnote automatically.

## 4. Preview images (real screenshots only)

- **Projects / case studies** — the preview must be a **real screenshot of the delivered product** (never stock, never a mock, never a diagram):
  1. Run the site (`npm run dev` or `npm run preview` after `npm run build`) and capture the real pages at 1440×900 (Playwright/DevTools screenshot, light theme).
  2. Optimize with the project script (Pillow required):
     ```bash
     python3 scripts/optimize-work-previews.py <home-png> <audit-png>
     ```
     The script asserts 1440×900 input and writes WebP (q80) at native + half size into `assets/images/work/` (logical sources; hashed copies materialize into `public/images/` on build). For a new project, extend the script's calls with the new capture (or run it once per capture). Live-site previews refresh via `bash scripts/refresh-portfolio-previews.sh`.
  3. Reference the files in `previewFor(id)` through the **image manifest** (`imageUrl()` — never hard-coded `/images/...` paths) with `src` + `srcset` (1440w + 720w) + descriptive Persian `alt`, plus optional `detailSrc`/`detailSrcset` for a second screenshot on the detail page.
- **Concepts** — no image files. Pick `layout: "form"` or `"course"`; the site renders the designed mock (labeled «نمونه نمایشی — سناریوی مفهومی») from `ConceptPreview.astro`.
- Photography elsewhere on the site is CC0, captioned, and registered in `docs/IMAGERY.md` — do not hotlink remote images.

Example registration (`src/data/work-previews.ts`):

```ts
import { imageUrl } from "../generated/image-manifest";

export function previewFor(id: string): WorkPreview {
  if (id === "elsa-hamrah") {
    return {
      type: "image",
      src: imageUrl("work/elsa-hamrah-hero.webp"),
      srcset: `${imageUrl("work/elsa-hamrah-hero.webp")} 1440w, ${imageUrl("work/elsa-hamrah-hero-800.webp")} 720w`,
      alt: "صفحه نخست فروشگاه السا همراه",
      detailSrc: imageUrl("work/elsa-hamrah-hero.webp"),
      detailSrcset: `${imageUrl("work/elsa-hamrah-hero.webp")} 1440w, ${imageUrl("work/elsa-hamrah-hero-800.webp")} 720w`,
      detailAlt: "فهرست محصولات دیجیتال فروشگاه السا همراه",
    };
  }
  // concepts → designed mock layout + screen-reader scenario
  return { type: "concept", layout: "form", scenario: "…" };
}
```

## 5. Performance & image delivery (read before touching images)

- **Every public image is content-addressed.** `npm run build` runs `scripts/build-image-manifest.mjs` (prebuild), which materializes sha256-hashed copies of every file in `assets/images/` into `public/images/` and writes `src/generated/image-manifest.ts`. All markup references images via `imageUrl("logical/path.ext")` from that module; the structural test **fails the build** if any built page references an unhashed `/images/` path or a missing file. Never hard-code `/images/...` URLs.
- **Caching:** `public/_headers` serves `/images/*`, `/_astro/*`, and `/fonts/*` with `immutable` (correct only because of the versioning above); HTML, `sitemap.xml`, `robots.txt` revalidate normally; `og.png`/`og/*`/`favicon.svg` get 1-day caching (social cards must not go stale for long).
- **Product screenshot workflow:** capture at 1440×900 from the production build (light theme), then `python3 scripts/optimize-work-previews.py shot.png <name>` emits the WebP pair; `npm run build` re-hashes. Alt/caption/provenance updates documented in `docs/IMAGERY.md`.
- **Social cards are committed; the build validates them.** Cards are rendered locally with `npm run generate:og` (`scripts/generate-og-images.py` — Python + Pillow) and committed under `public/og/`; `prebuild` runs `scripts/validate-og-assets.mjs` (Node, no extra dependencies) which fails the build if a required committed card is missing or not a 1200×630 PNG, and `scripts/generate-sitemap.mjs` writes `public/sitemap.xml` from the published content — drafts are excluded from both. The GitHub Pages build does **not** regenerate cards: a new/changed article needs `npm run generate:og` locally before committing (or `npm run build:with-og` to render + build in one command). First time on a machine? Run `python3 -m pip install -r requirements-og.txt`; `generate:og` preflights everything else.
- **Lab measurement:** `npm run build && node scripts/lab-server.mjs` serves `dist/` with Brotli/gzip (as a CDN does) for Lighthouse/CDP runs; `bash scripts/lab-benchmark.sh <outdir>` runs the 3×median sweep across the five representative routes (mobile + desktop).

## 6. Verification checklist for a new entry

```bash
npm run check          # content schema validation — catches wrong types/fields
npm test               # content honesty tests (metrics/concepts/project rules)
npm run build          # builds the new /work/<slug> page
bash scripts/verify.sh # canonical full gate
```

Then look at `/work`, `/work/<slug>`, and — if you changed `HOMEPAGE_PROOF` — the homepage proof section in the browser (desktop + mobile, both themes) — the tag, outcome marker, preview, and detail-page rail should all match the entry's type.

---

## Agent workflow

DSH is the agent runtime. The project adapts [dsh-workflow](https://github.com/imdanialrashidi/dsh-workflow) v0.4. Project skills live in `.dsh/skills/` and are loaded on demand with the `skill` tool or a `/name` invocation; `AGENTS.md` is the entry point, `docs/WORKFLOW.md` owns routing, `docs/QUALITY.md` owns acceptance, evidence and review policy, and `docs/HARNESS.md` owns execution mechanics. `/production` handles launch-readiness assessments or hardening requests; `/ship` is the opt-in team-delivery step. Checks report `passed`, `failed`, `blocked`, `unproven`, or `unexecuted`, separate from the verify verdict (`pass`/`fail`/`incomplete`) and the review or production verdict (`ready`/`changes required`/`blocked`). No global workflow install is required, and a same-name project skill shadows a user-level one. No legacy agent config, command pack, or workflow package is used.

## Verification lanes

- **Tiny low-risk fix:** `/quick-fix` — inspect → change → targeted check → diff review; no plan, todo, subagent, or broad gate.
- **Targeted/affected:** `/verify` affected lane — exact new test first, then nearest existing tests by code reference; unmatched files use the feature lane or the full gate.
- **Feature:** once after a bounded change: project contract + relevant tests + build.
- **Full:** `bash scripts/verify.sh` — DSH workflow self-checks + secret scan, builds the project (fresh `dist/` for structural tests), then runs `scripts/project-verify.sh` (Noveno doc/branding/env contract), `npm run check`, and `npm test`. CI mirrors this in `.github/workflows/quality.yml`.
- **Readiness / hardening:** `/production` — identifies the candidate and workload, selects applicable gates, exercises failure and recovery, and reports `ready`, `changes required`, or `blocked` without treating an assessment as edit authority.
- **Formatting:** `npm run format:check` (also enforced in CI) — formatting is mechanical; never hand-fix format-only feedback.

Structural tests (run inside the gate) also pin the design contract: the flowchart grammar classes are banned from built output, the homepage LCP is the headline text (no hero image preload, no eager images, brand artwork is an inline SVG, below-fold screenshots stay lazy), every `/images/` reference must be content-hashed and exist on disk, fonts ≤ 200 KB (four subsets), interactive JS ≤ 15 KB gzip, every page `fa` + `dir="rtl"`, theme anchors present, no dead links, no env names leaked, and no Cloudflare-only config files ship in the artifact.

## Browser QA (when available)

The runtime's browser capability, when configured (no MCP setup); accessibility snapshots and DOM/console/network evidence first, screenshots under `.artifacts/` as reproducible artifacts. If no browser capability is available, mark appearance/interaction criteria `unproven`. Deterministic browser tests stay separate from interactive exploration. The audit journey's delivery states are covered by `tests/audit-retry.test.mjs` against a scriptable Web3Forms mock.

## Contact / facts

Brand: Noveno / نوونو · WhatsApp/Telegram/Phone: 09102256986 · Email: imdanialrashidi@gmail.com · Instagram: @noveno_ir
