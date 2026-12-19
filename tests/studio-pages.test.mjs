import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { packageById } from "../src/data/pricing.ts";
import { SERVICE_PAGES } from "../src/data/services.ts";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const serviceSlugs = [
  "education",
  "industrial",
  "custom-software",
  "ecommerce-automation",
  "acquisition",
  "agency",
  "maintenance",
];

function page(rel) {
  const file = path.join(dist, rel);
  assert.ok(fs.existsSync(file), `missing built page ${rel} — run npm run build`);
  return fs.readFileSync(file, "utf8");
}

function titleOf(html) {
  return /<title>([^<]+)<\/title>/.exec(html)?.[1] ?? "";
}

function descriptionOf(html) {
  return /<meta name="description" content="([^"]+)"/.exec(html)?.[1] ?? "";
}

test("service hub links every dedicated market page and each page builds with unique metadata", () => {
  const hub = page("services/index.html");
  const titles = new Set();
  const descriptions = new Set();
  const sitemap = fs.readFileSync(path.join(root, "public", "sitemap.xml"), "utf8");
  for (const slug of serviceSlugs) {
    const href = `/services/${slug}`;
    assert.ok(hub.includes(`href="${href}"`), `services hub must link ${href}`);
    const html = page(`services/${slug}/index.html`);
    assert.ok(html.includes(`rel="canonical" href="https://noveno.ir${href}"`), `${href} canonical`);
    assert.ok(html.includes(`"@type":"Service"`), `${href} Service JSON-LD`);
    assert.ok(html.includes(`href="/audit?service=`), `${href} must offer a project inquiry CTA`);
    assert.ok(html.includes("تحویل‌شدنی‌های این مسیر"), `${href} must list deliverables`);
    assert.ok(html.includes("محدودهٔ قیمت برای این مسیر"), `${href} must show price expectations`);
    assert.ok(sitemap.includes(`<loc>https://noveno.ir${href}</loc>`), `${href} sitemap entry`);
    const title = titleOf(html);
    const description = descriptionOf(html);
    assert.ok(title && !titles.has(title), `${href} title must be unique`);
    assert.ok(description && !descriptions.has(description), `${href} description must be unique`);
    titles.add(title);
    descriptions.add(description);
  }
});

test("homepage leads with studio positioning and real work, and the work index prioritizes the two products", () => {
  const home = page("index.html");
  assert.match(home, /<h1[^>]*>نرم‌افزار اختصاصی برای آموزش، صنعت و فروش\.<\/h1>/);
  assert.ok(home.includes('href="/audit"'), "homepage primary CTA");
  assert.ok(home.includes("کارهای منتشرشده:"), "homepage credibility line");
  const work = page("work/index.html");
  assert.ok(work.includes("پروژهٔ مشتری"), "client label");
  assert.ok(work.includes("محصول مستقل"), "independent product label");
  const fe = work.indexOf("/work/fastenglish-podcast");
  const kid = work.indexOf("/work/kidotalks");
  assert.ok(fe > -1 && kid > -1 && fe < kid, "Fast English precedes Kidotalks in the work index");
  assert.ok(work.includes("data-work-filter"), "engagement filter remains available");
});

test("work-detail inquiry CTAs preselect the matching service", () => {
  assert.match(
    page("work/kidotalks/index.html"),
    /href="\/audit\?service=education_platform"/,
    "educational products must prefill education",
  );
  assert.match(
    page("work/elsa-hamrah/index.html"),
    /href="\/audit\?service=ecommerce_automation"/,
    "e-commerce work must prefill e-commerce/automation",
  );
  assert.match(
    page("work/gym-log/index.html"),
    /href="\/audit\?service=custom_software"/,
    "independent app must prefill custom software",
  );
});

test("pricing page shows USD bases and leaks no internal economics or stale toman prices", () => {
  const pricing = page("pricing/index.html");
  assert.ok(pricing.includes("۹۰ دلار"), "landing base price in USD");
  assert.ok(pricing.includes("۴۲۰ تا ۸۸۰ دلار"), "education platform range in USD");
  assert.ok(pricing.includes("۱۷ دلار"), "monthly maintenance base in USD");
  assert.ok(!pricing.includes("۲۴.۹ میلیون تومان"), "old toman offer removed");
  for (const banned of ["حاشیهٔ سود", "کف قیمت", "پورسانت", "هزینهٔ داخلی"]) {
    assert.ok(!pricing.includes(banned), `public pricing leaks internal term: ${banned}`);
  }
  const home = page("index.html");
  assert.ok(home.includes("قیمت‌ها"), "homepage pricing teaser");
});

test("project inquiry exposes the qualification fields and thank-you distinguishes provider acceptance", () => {
  const audit = page("audit/index.html");
  for (const name of [
    "requested_service",
    "industry",
    "project_scope",
    "budget_range",
    "timeline",
    "details",
    "phone",
    "business_name",
  ]) {
    assert.ok(audit.includes(`name="${name}"`), `audit form missing field ${name}`);
  }
  const thanks = page("audit/thank-you/index.html");
  assert.ok(thanks.includes("سرویس دریافت فرم، ثبت درخواست را تأیید کرد"), "provider acceptance wording");
  assert.ok(thanks.includes("تحویل نهایی ایمیل ممکن است"), "inbox-delivery distinction");
  assert.ok(!thanks.includes("به‌صورت امن ارسال شد"), "no overclaim of guaranteed delivery");
  assert.ok(/rel="canonical" href="https:\/\/noveno\.ir\/audit"/.test(audit), "audit canonical");
});

test("service definitions reference real packages and published evidence", () => {
  const slugs = new Set();
  for (const service of SERVICE_PAGES) {
    assert.ok(!slugs.has(service.slug), `duplicate service slug ${service.slug}`);
    slugs.add(service.slug);
    assert.ok(service.packageIds.length > 0, `${service.slug} needs a price expectation`);
    for (const id of service.packageIds) {
      assert.ok(packageById(id), `${service.slug} references unknown package ${id}`);
    }
    assert.ok(service.deliverables.length >= 4, `${service.slug} needs concrete deliverables`);
    assert.ok(service.problems.length >= 2, `${service.slug} needs recognizable problems`);
    for (const evidenceSlug of service.evidence) {
      assert.ok(
        fs.existsSync(path.join(root, "src", "content", "work", `${evidenceSlug}.md`)),
        `${service.slug} references unknown work ${evidenceSlug}`,
      );
    }
  }
  assert.equal(SERVICE_PAGES.length, 7);
});
