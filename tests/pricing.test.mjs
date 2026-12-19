import assert from "node:assert/strict";
import { test } from "node:test";

import {
  exchangeRateNote,
  formatPackageToman,
  formatPackageUsd,
  formatRateDate,
  PRICE_PACKAGES,
  PRICING_IRR_FALLBACK_NOTE,
  resolvePricingDisplay,
  tomanValue,
} from "../src/data/pricing.ts";

const NOW = new Date("2026-12-20T12:00:00Z");

test("USD package catalogue exposes only public base prices and unique codes", () => {
  assert.ok(PRICE_PACKAGES.length >= 12);
  assert.equal(new Set(PRICE_PACKAGES.map((pkg) => pkg.code)).size, PRICE_PACKAGES.length);
  for (const pkg of PRICE_PACKAGES) {
    assert.ok(pkg.price.min > 0, `${pkg.id} has a positive base price`);
    if (pkg.price.max !== undefined) assert.ok(pkg.price.max >= pkg.price.min);
    assert.ok(pkg.scope.length > 20, `${pkg.id} carries a public scope`);
    assert.ok(!/حاشیه|هزینهٔ داخلی|کف قیمت|پورسانت/.test(pkg.scope), `${pkg.id} leaks internal economics`);
  }
});

test("USD and toman formatting and independently calculated conversions", () => {
  // Independent arithmetic: 2,910,000 IRR/USD = 291,000 toman/USD.
  // $90 = 26,190,000 toman; $420 = 122,220,000; $880 = 256,080,000; $1000 = 291,000,000.
  assert.equal(tomanValue(90, 2_910_000), 26_190_000);
  assert.equal(tomanValue(420, 2_910_000), 122_220_000);
  assert.equal(tomanValue(880, 2_910_000), 256_080_000);
  assert.equal(tomanValue(1000, 2_910_000), 291_000_000);
  assert.equal(formatPackageUsd({ min: 225, max: 300 }), "۲۲۵ تا ۳۰۰ دلار");
  assert.equal(formatPackageToman({ min: 420, max: 880 }, 2_910_000), "۱۲۲٬۲۲۰٬۰۰۰ تا ۲۵۶٬۰۸۰٬۰۰۰ تومان");
  assert.equal(formatRateDate("2026-12-19"), "۲۸ آذر ۱۴۰۵");
});

test("valid fresh rate is labelled and displayed", () => {
  const display = resolvePricingDisplay({
    rate: "2,910,000",
    rateDate: "2026-12-19",
    source: "نرخ فروش بازار",
    now: NOW,
  });
  assert.equal(display.status, "active");
  assert.equal(display.usdIrrRate, 2_910_000);
  assert.equal(display.usdTomanRate, 291_000);
  const note = exchangeRateNote(display);
  assert.match(note, /تقریبی/);
  assert.match(note, /۲۹۱٬۰۰۰ تومان/);
  assert.match(note, /۲۸ آذر ۱۴۰۵/);
  assert.match(note, /نرخ فروش بازار/);
});

test("missing, malformed, future and stale rates never produce a conversion", () => {
  assert.equal(resolvePricingDisplay({ rate: "", rateDate: "2026-12-19", now: NOW }).status, "missing");
  assert.equal(resolvePricingDisplay({ rate: "abc", rateDate: "2026-12-19", now: NOW }).status, "invalid");
  assert.equal(resolvePricingDisplay({ rate: "-10", rateDate: "2026-12-19", now: NOW }).status, "invalid");
  assert.equal(
    resolvePricingDisplay({ rate: "2910000", rateDate: "2026-02-30", now: NOW }).status,
    "invalid",
  );
  assert.equal(
    resolvePricingDisplay({ rate: "2910000", rateDate: "2026-12-21", now: NOW }).status,
    "invalid",
  );
  const stale = resolvePricingDisplay({ rate: "2910000", rateDate: "2026-12-12", now: NOW });
  assert.equal(stale.status, "stale");
  assert.equal(stale.usdIrrRate, undefined);
  assert.equal(exchangeRateNote(stale), PRICING_IRR_FALLBACK_NOTE);
  for (const display of [
    resolvePricingDisplay({ rate: "", rateDate: "", now: NOW }),
    resolvePricingDisplay({ rate: "abc", rateDate: "2026-12-19", now: NOW }),
    stale,
  ]) {
    assert.equal(display.usdIrrRate, undefined, "no rate survives an unusable configuration");
    assert.equal(exchangeRateNote(display), PRICING_IRR_FALLBACK_NOTE);
  }
});

test("seven-day freshness boundary stays valid and eight days is stale", () => {
  const boundary = resolvePricingDisplay({ rate: "2910000", rateDate: "2026-12-13", now: NOW });
  assert.equal(boundary.status, "active");
  const eightDays = resolvePricingDisplay({ rate: "2910000", rateDate: "2026-12-12", now: NOW });
  assert.equal(eightDays.status, "stale");
});
