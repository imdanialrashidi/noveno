import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPackageToman, PRICE_PACKAGES } from "../src/data/pricing.ts";

test("Toman package catalogue exposes only public base prices and unique codes", () => {
  assert.ok(PRICE_PACKAGES.length >= 12);
  assert.equal(new Set(PRICE_PACKAGES.map((pkg) => pkg.code)).size, PRICE_PACKAGES.length);
  for (const pkg of PRICE_PACKAGES) {
    assert.ok(pkg.price.min > 0, `${pkg.id} has a positive base price`);
    if (pkg.price.max !== undefined) assert.ok(pkg.price.max >= pkg.price.min);
    assert.ok(pkg.scope.length > 20, `${pkg.id} carries a public scope`);
    assert.ok(!/حاشیه|هزینهٔ داخلی|کف قیمت|پورسانت/.test(pkg.scope), `${pkg.id} leaks internal economics`);
  }
});

test("toman amounts preserve the decimal digit and range boundaries", () => {
  assert.equal(formatPackageToman({ min: 59_900_000 }), "از ۵۹٫۹ میلیون تومان");
  assert.equal(formatPackageToman({ min: 8_900_000, max: 19_900_000 }), "۸٫۹ تا ۱۹٫۹ میلیون تومان");
  for (const { price } of PRICE_PACKAGES) {
    for (const value of [price.min, price.max]) {
      if (value !== undefined) assert.ok(value % 1_000_000 === 900_000 || value % 10_000_000 === 9_000_000);
    }
  }
});
