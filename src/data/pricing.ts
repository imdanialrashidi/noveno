/** Fixed public prices in whole toman. */
import type { ServiceKey } from "./service-catalog.ts";

export interface TomanRange {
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
  readonly price: TomanRange;
  readonly kind: "project" | "monthly";
  readonly scope: string;
  readonly service: ServiceKey;
  readonly recommended?: boolean;
}

export const PRICE_GROUPS: readonly PriceGroup[] = [
  {
    id: "discovery",
    title: "تحلیل و شروع",
    note: "پیش از قیمت قطعی، مسئله و محدودهٔ مرحلهٔ اول را روشن می‌کنیم.",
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
    price: { min: 8_900_000, max: 19_900_000 },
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
    price: { min: 119_000_000, max: 259_000_000 },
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
    price: { min: 79_900_000, max: 149_000_000 },
    kind: "project",
    scope: "یک خانوادهٔ محصول، مشخصات درخواست، ارجاع به کارشناس و پیگیری پیش‌فاکتور. اتصال حسابداری جدا است.",
    service: "industrial_b2b",
  },
  {
    id: "dealer_panel",
    code: "P2",
    name: "پنل پخش و نمایندگان",
    group: "industrial",
    price: { min: 99_900_000, max: 349_000_000 },
    kind: "project",
    scope: "یک جریان سفارش عمده و نقش‌های مصوب. اعتبارسنجی مالی و همگام‌سازی انبار مستقل‌اند.",
    service: "industrial_b2b",
  },
  {
    id: "custom_software",
    code: "P3",
    name: "نرم‌افزار یا اپلیکیشن اختصاصی",
    group: "software",
    price: { min: 119_000_000, max: 349_000_000 },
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
    price: { min: 25_900_000, max: 89_000_000 },
    kind: "project",
    scope: "یک جریان بین دو سامانه با رابط مستند، ثبت خطا و مسیر دستی پشتیبان.",
    service: "ecommerce_automation",
  },
  {
    id: "landing",
    code: "L1",
    name: "صفحهٔ جذب",
    group: "growth",
    price: { min: 25_900_000 },
    kind: "project",
    scope: "یک صفحهٔ فارسی برای یک خدمت، یک فرم و یک مقصد ثبت، همراه با سنجش پایه.",
    service: "acquisition_system",
  },
  {
    id: "acquisition_system",
    code: "L2",
    name: "سیستم جذب یا پذیرش",
    group: "growth",
    price: { min: 46_900_000 },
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
    price: { min: 64_900_000, max: 89_000_000 },
    kind: "project",
    scope: "حداکثر دو مسیر، سه صفحه، ثبت منبع، گزارش تبدیل و یک بازبینی پس از انتشار. بهبود مستمر جدا است.",
    service: "acquisition_system",
  },
  {
    id: "company_website",
    code: "W1",
    name: "وب‌سایت شرکتی",
    group: "growth",
    price: { min: 39_900_000, max: 79_900_000 },
    kind: "project",
    scope: "تا پنج صفحهٔ فارسی، فرم تماس و یک الگوی خدمت با محتوای آماده.",
    service: "custom_software",
  },
  {
    id: "ecommerce",
    code: "E1",
    name: "فروشگاه استاندارد",
    group: "growth",
    price: { min: 59_900_000, max: 119_000_000 },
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
    price: { min: 4_900_000 },
    kind: "monthly",
    scope: "تا ۱ ساعت در ماه؛ بررسی سلامت و نسخهٔ پشتیبان موجود. پاسخ اولیه تا ۲ روز کاری.",
    service: "maintenance_support",
  },
  {
    id: "support",
    code: "M2",
    name: "پشتیبانی و گزارش",
    group: "support",
    price: { min: 9_900_000 },
    kind: "monthly",
    scope: "تا ۲ ساعت در ماه؛ نگهداری، گزارش کوتاه و تغییر جزئی. پاسخ اولیه تا ۱ روز کاری.",
    service: "maintenance_support",
  },
  {
    id: "improvement",
    code: "M3",
    name: "بهبود فعال",
    group: "support",
    price: { min: 17_900_000 },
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
    price: { min: 15_900_000, max: 34_900_000 },
    kind: "monthly",
    scope: "بسته به توافق، ۳ تا ۷ ساعت در ماه؛ نگهداری و ارتقای محدود یک محصول. پاسخ اولیه تا ۴ ساعت کاری.",
    service: "maintenance_support",
  },
] as const;

export const PRICING_BASE_NOTE =
  "مبلغ نهایی پس از بررسی پروژه مشخص می‌شود. مالیات، سرویس‌های جانبی، تبلیغات و تولید محتوا جداگانه محاسبه می‌شوند.";

const millions = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 3 });

export function formatPackageToman({ min, max }: TomanRange): string {
  const start = millions.format(min / 1_000_000);
  const range = max && max !== min ? `${start} تا ${millions.format(max / 1_000_000)}` : `از ${start}`;
  return `${range} میلیون تومان`;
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
