/**
 * Public pricing source of truth.
 *
 * Values are base prices in US dollars, taken from the founder's pricing
 * reference. Internal cost floors, margins, and negotiation rules are not
 * part of this module. Iranian toman equivalents are optional: they are
 * rendered only when a build-time IRR/USD rate and its calendar date are
 * valid and fresh (within USD_IRR_RATE_MAX_AGE_DAYS).
 */

import type { ServiceKey } from "./service-catalog.ts";

export interface UsdRange {
  readonly min: number;
  readonly max?: number;
}

export type PriceGroupId = "discovery" | "education" | "industrial" | "software" | "growth" | "support";

export interface PriceGroup {
  readonly id: PriceGroupId;
  readonly title: string;
  readonly note: string;
}

export interface PricePackage {
  readonly id: string;
  readonly code: string;
  readonly name: string;
  readonly group: PriceGroupId;
  readonly price: UsdRange;
  readonly kind: "project" | "monthly";
  readonly scope: string;
  readonly service: ServiceKey;
  readonly recommended?: boolean;
}

export const PRICE_GROUPS: readonly PriceGroup[] = [
  {
    id: "discovery",
    title: "تحلیل و شروع",
    note: "پیش از قیمت قطعی، مسئله و محدودهٔ مرحلهٔ اول را روشن میکنیم.",
  },
  {
    id: "education",
    title: "آموزش و اشتراک",
    note: "برای آموزشگاه‌ها، ناشران آموزشی و محصولات دارای اشتراک.",
  },
  {
    id: "industrial",
    title: "صنعت و B2B",
    note: "برای تولیدکنندگان، پخش‌کنندگان و فروش عمده.",
  },
  {
    id: "software",
    title: "نرم‌افزار اختصاصی",
    note: "نسخهٔ اول یک محصول یا جریان کاری اختصاصی، پس از تحلیل.",
  },
  {
    id: "growth",
    title: "جذب، فروش و وب",
    note: "پروژه‌های محدودتر با خروجی و مرز روشن.",
  },
  {
    id: "support",
    title: "پشتیبانی ماهانه",
    note: "برای محصولات منتشرشده؛ ماهانه و با سقف ساعت مشخص.",
  },
] as const;

export const PRICE_PACKAGES: readonly PricePackage[] = [
  {
    id: "discovery",
    code: "D1",
    name: "تحلیل و طراحی راهکار",
    group: "discovery",
    price: { min: 30, max: 70 },
    kind: "project",
    scope:
      "یک جریان مشخص: نقشهٔ گردش کار، نیازها، ریسک‌ها، اولویت‌ها، آزمون‌های پذیرش و برآورد مرحلهٔ اول. شامل جلسهٔ حداکثر ۶۰ دقیقه‌ای و یک نوبت اصلاح اطلاعات.",
    service: "discovery",
  },
  {
    id: "education_platform",
    code: "P1",
    name: "محصول آموزشی اشتراکی",
    group: "education",
    price: { min: 420, max: 880 },
    kind: "project",
    scope: "وب‌اپ، یک مسیر اشتراک، دسترسی کاربر و پنل پایه. اپ بومی، حقوق محتوا و مهاجرت جدا برآورد می‌شوند.",
    service: "education_platform",
    recommended: true,
  },
  {
    id: "industrial_b2b",
    code: "B1",
    name: "استعلام صنعتی",
    group: "industrial",
    price: { min: 280, max: 500 },
    kind: "project",
    scope: "یک خانوادهٔ محصول، مشخصات درخواست، ارجاع به کارشناس و پیگیری پیش‌فاکتور. اتصال حسابداری جدا است.",
    service: "industrial_b2b",
  },
  {
    id: "dealer_panel",
    code: "P2",
    name: "پنل پخش و نمایندگان",
    group: "industrial",
    price: { min: 350, max: 1200 },
    kind: "project",
    scope: "یک جریان سفارش عمده و نقش‌های مصوب. اعتبارسنجی مالی و همگام‌سازی انبار مستقل‌اند.",
    service: "industrial_b2b",
  },
  {
    id: "custom_software",
    code: "P3",
    name: "نرم‌افزار یا اپلیکیشن اختصاصی",
    group: "software",
    price: { min: 420, max: 1200 },
    kind: "project",
    scope:
      "یک نسخهٔ اول تعریف‌شده پس از تحلیل، وب یا موبایل. پلتفرم دوم، انتشار، زیرساخت و اتصال‌های جدید جدا هستند.",
    service: "custom_software",
  },
  {
    id: "automation",
    code: "A1",
    name: "اتوماسیون محدود",
    group: "software",
    price: { min: 90, max: 300 },
    kind: "project",
    scope: "یک جریان بین دو سامانه با رابط مستند، ثبت خطا و مسیر دستی پشتیبان.",
    service: "ecommerce_automation",
  },
  {
    id: "landing",
    code: "L1",
    name: "صفحهٔ جذب",
    group: "growth",
    price: { min: 90 },
    kind: "project",
    scope: "یک صفحهٔ فارسی برای یک خدمت، یک فرم و یک مقصد ثبت، همراه با سنجش پایه.",
    service: "acquisition_system",
  },
  {
    id: "acquisition_system",
    code: "L2",
    name: "سیستم جذب یا پذیرش",
    group: "growth",
    price: { min: 160 },
    kind: "project",
    scope:
      "یک دوره یا خدمت، فرم، یک مسیر پیگیری، دو کاربر در ابزار آماده، گزارش منبع، خروجی و ۴۵ دقیقه آموزش.",
    service: "acquisition_system",
  },
  {
    id: "growth_system",
    code: "L3",
    name: "سیستم رشد",
    group: "growth",
    price: { min: 225, max: 300 },
    kind: "project",
    scope: "حداکثر دو مسیر، سه صفحه، ثبت منبع، گزارش تبدیل و یک بازبینی پس از انتشار. بهبود مستمر جدا است.",
    service: "acquisition_system",
  },
  {
    id: "company_website",
    code: "W1",
    name: "وب‌سایت شرکتی",
    group: "growth",
    price: { min: 140, max: 275 },
    kind: "project",
    scope: "تا پنج صفحهٔ فارسی، فرم تماس و یک الگوی خدمت با محتوای آماده.",
    service: "custom_software",
  },
  {
    id: "ecommerce",
    code: "E1",
    name: "فروشگاه استاندارد",
    group: "growth",
    price: { min: 210, max: 420 },
    kind: "project",
    scope:
      "فروشگاه روی بستر آماده، یک درگاه در صورت دسترسی، یک روش ارسال و پنج کالای نمونه. انبارداری و ورود انبوه جدا است.",
    service: "ecommerce_automation",
  },
  {
    id: "maintenance",
    code: "M1",
    name: "نگهداری",
    group: "support",
    price: { min: 17 },
    kind: "monthly",
    scope: "تا ۱ ساعت در ماه؛ بررسی سلامت و نسخهٔ پشتیبان موجود. پاسخ اولیه تا ۲ روز کاری.",
    service: "maintenance_support",
  },
  {
    id: "support",
    code: "M2",
    name: "پشتیبانی و گزارش",
    group: "support",
    price: { min: 35 },
    kind: "monthly",
    scope: "تا ۲ ساعت در ماه؛ نگهداری، گزارش کوتاه و تغییر جزئی. پاسخ اولیه تا ۱ روز کاری.",
    service: "maintenance_support",
  },
  {
    id: "improvement",
    code: "M3",
    name: "بهبود فعال",
    group: "support",
    price: { min: 60 },
    kind: "monthly",
    scope:
      "تا ۴ ساعت در ماه با یک جلسهٔ ۳۰ دقیقه‌ای و یک بهبود توافق‌شده در سقف وقت. پاسخ اولیه تا ۱ روز کاری.",
    service: "maintenance_support",
  },
  {
    id: "dedicated_retainer",
    code: "M4",
    name: "پشتیبانی محصول اختصاصی",
    group: "support",
    price: { min: 55, max: 120 },
    kind: "monthly",
    scope: "بسته به توافق، ۳ تا ۷ ساعت در ماه؛ نگهداری و ارتقای محدود یک محصول. پاسخ اولیه تا ۴ ساعت کاری.",
    service: "maintenance_support",
  },
] as const;

export const PRICING_BASE_NOTE =
  "قیمت‌ها نقطهٔ شروع به دلار آمریکا هستند و دامنهٔ نهایی پس از بررسی مشخص می‌شود. مالیات، هزینهٔ سرویس‌های ثالث، تبلیغات و تولید محتوا جدا محاسبه می‌شوند. اعتبار پیشنهاد رسمی ۷ روز است.";

export const PRICING_IRR_FALLBACK_NOTE =
  "معادل ریالی هنگام صدور پیشنهاد و بر اساس نرخ روز محاسبه می‌شود؛ این صفحه قیمت‌های پایه را به دلار آمریکا نشان می‌دهد.";

export const USD_IRR_RATE_MAX_AGE_DAYS = 7;

export interface PricingDisplay {
  readonly status: "active" | "missing" | "invalid" | "stale";
  readonly usdIrrRate?: number;
  readonly usdTomanRate?: number;
  readonly rateDate?: string;
  readonly rateDateLabel?: string;
  readonly source?: string;
}

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(AR_DIGITS.indexOf(digit)));
}

function faNumber(value: number): string {
  return new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(value);
}

function parseRate(raw: string | undefined): number | null {
  if (typeof raw !== "string" || raw.trim() === "") return null;
  const cleaned = normalizeDigits(raw).replace(/[,٬\s]/g, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const rate = Number(cleaned);
  if (!Number.isFinite(rate) || rate <= 0 || rate > 1_000_000_000_000) return null;
  return rate;
}

function parseIsoDate(raw: string | undefined): number | null {
  if (typeof raw !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const [year, month, day] = raw.split("-").map(Number);
  const utc = Date.UTC(year, month - 1, day);
  const date = new Date(utc);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return utc;
}

export function formatRateDate(isoDate: string): string {
  const utc = parseIsoDate(isoDate);
  if (utc === null) return isoDate;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(utc + 12 * 60 * 60 * 1000));
}

/**
 * Resolve optional toman display. Rate is IRR per USD (current rial), so
 * toman = USD × rate / 10. Missing, malformed, future, or older-than-7-days
 * configurations never produce a displayed conversion.
 */
export function resolvePricingDisplay(input: {
  rate?: string;
  rateDate?: string;
  source?: string;
  now?: Date;
  maxAgeDays?: number;
}): PricingDisplay {
  const rate = parseRate(input.rate);
  if (rate === null) {
    return { status: input.rate && input.rate.trim() !== "" ? "invalid" : "missing" };
  }
  const isoDate = (input.rateDate ?? "").trim();
  const dateUtc = parseIsoDate(isoDate);
  if (dateUtc === null) return { status: "invalid" };
  const now = input.now ?? new Date();
  // Rates are quoted on a Tehran calendar day; compare against Tehran's
  // date so a UTC build near midnight does not reject today's rate as future.
  const [tehranYear, tehranMonth, tehranDay] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(now)
    .split("-")
    .map(Number);
  const todayUtc = Date.UTC(tehranYear, tehranMonth - 1, tehranDay);
  const ageDays = Math.floor((todayUtc - dateUtc) / 86_400_000);
  if (ageDays < 0) return { status: "invalid" };
  const maxAgeDays = input.maxAgeDays ?? USD_IRR_RATE_MAX_AGE_DAYS;
  if (ageDays > maxAgeDays) return { status: "stale" };
  return {
    status: "active",
    usdIrrRate: rate,
    usdTomanRate: rate / 10,
    rateDate: isoDate,
    rateDateLabel: formatRateDate(isoDate),
    source: typeof input.source === "string" && input.source.trim() !== "" ? input.source.trim() : undefined,
  };
}

export function formatUsdAmount(amount: number): string {
  return `${faNumber(amount)} دلار`;
}

export function formatPackageUsd(price: UsdRange): string {
  if (price.max !== undefined && price.max !== price.min) {
    return `${faNumber(price.min)} تا ${faNumber(price.max)} دلار`;
  }
  return `از ${faNumber(price.min)} دلار`;
}

export function tomanValue(usd: number, usdIrrRate: number): number {
  return Math.round((usd * usdIrrRate) / 10);
}

export function formatTomanAmount(usd: number, usdIrrRate: number): string {
  return `${faNumber(tomanValue(usd, usdIrrRate))} تومان`;
}

export function formatPackageToman(price: UsdRange, usdIrrRate: number): string {
  if (price.max !== undefined && price.max !== price.min) {
    return `${faNumber(tomanValue(price.min, usdIrrRate))} تا ${faNumber(tomanValue(price.max, usdIrrRate))} تومان`;
  }
  return `${faNumber(tomanValue(price.min, usdIrrRate))} تومان`;
}

export function exchangeRateNote(display: PricingDisplay): string {
  if (display.status !== "active" || !display.usdIrrRate || !display.usdTomanRate) {
    return PRICING_IRR_FALLBACK_NOTE;
  }
  const source = display.source ? ` (${display.source})` : "";
  return `معادل‌های تومان تقریبی‌اند و بر پایهٔ نرخ ${faNumber(display.usdTomanRate)} تومان برای هر دلار، ثبت‌شده در ${display.rateDateLabel}${source} محاسبه شده‌اند. مبلغ قطعی در پیشنهاد و بر اساس نرخ روز اعلام می‌شود.`;
}

export function packageById(id: string): PricePackage | undefined {
  return PRICE_PACKAGES.find((item) => item.id === id);
}

export function packagesForService(service: ServiceKey): readonly PricePackage[] {
  return PRICE_PACKAGES.filter((item) => item.service === service);
}

export function packagesForGroup(group: PriceGroupId): readonly PricePackage[] {
  return PRICE_PACKAGES.filter((item) => item.group === group);
}
