/**
 * Site-wide public constants: navigation, contact facts, positioning copy,
 * shared FAQ and the labels used by the work collection.
 * Pricing lives in `src/data/pricing.ts`; service pages in `src/data/services.ts`.
 */

export const CTA_URL = "/audit";

export const HERO_KICKER = "استودیوی مستقل نرم‌افزار برای کسب‌وکارهای ایرانی";
export const HERO_HEADLINE = "نرم‌افزار اختصاصی برای آموزش، صنعت و فروش.";
export const HERO_LEAD =
  "نوونو محصولات وب و موبایل، پلتفرم‌های آموزشی و سامانه‌های سفارش و فروش را از تحلیل مسئله تا انتشار و پشتیبانی می‌سازد.";
export const HERO_MICROCOPY =
  "گفت‌وگوی اولیه رایگان است و حدود ۱۵ دقیقه طول می‌کشد. اگر همکاری مناسب نباشد، صریح می‌گویم.";
export const PRIMARY_CTA_LABEL = "شروع پروژه";
export const SECONDARY_CTA_LABEL = "دیدن نمونه‌کارها";

export const GOOGLE_SITE_VERIFICATION = "2iOJHcK1PglZdQc_FBOOZRu55LmikB_HLm0BUjACqWw";
export const BING_SITE_VERIFICATION = "08FE4B30F915F3371AE65E18279D5F6A";

export const CONTACT = {
  phone: "09102256986",
  phoneHref: "tel:09102256986",
  phoneIntl: "+98-910-225-6986",
  whatsappHref: "https://wa.me/989102256986",
  telegramHref: "https://t.me/noveno_ir",
  email: "imdanialrashidi@gmail.com",
  emailHref: "mailto:imdanialrashidi@gmail.com",
  instagramHandle: "@noveno_ir",
  instagramHref: "https://instagram.com/noveno_ir",
} as const;

export const NAV_LINKS = [
  { href: "/services", label: "راهکارها" },
  { href: "/work", label: "نمونه‌کارها" },
  { href: "/pricing", label: "قیمت‌ها" },
  { href: "/process", label: "فرآیند" },
  { href: "/blog", label: "وبلاگ" },
  { href: "/about", label: "درباره" },
] as const;

export const SITE_NAME_EN = "NOVENO";

/** Direct answer to a qualified visitor's first question. */
export const FOCUS_MARKETS = [
  {
    id: "education",
    name: "آموزش و اشتراک",
    text: "پلتفرم آموزشی، پذیرش، کتابخانهٔ محتوا و اشتراک برای آموزشگاه‌ها و محصولات آموزشی.",
    href: "/services/education",
  },
  {
    id: "industrial",
    name: "صنعت، پخش و B2B",
    text: "استعلام، پیش‌فاکتور، قیمت همکار، پنل نمایندگان و سفارش عمده.",
    href: "/services/industrial",
  },
  {
    id: "software",
    name: "نرم‌افزار اختصاصی",
    text: "وب‌اپ، اپلیکیشن موبایل و ابزار داخلی برای جریان‌های کاری خاص.",
    href: "/services/custom-software",
  },
  {
    id: "ecommerce",
    name: "فروشگاه و اتوماسیون",
    text: "مسیر خرید روشن و اتصال سامانه‌ها برای حذف کار دستی.",
    href: "/services/ecommerce-automation",
  },
] as const;

export const PROCESS_STAGES = [
  {
    label: "گفت‌وگوی اولیه",
    description:
      "یک تماس کوتاه و رایگان برای فهم مسئله، تناسب و مسیر احتمالی. خروجی، تصمیم دربارهٔ قدم بعد است.",
  },
  {
    label: "تحلیل و طراحی راهکار",
    description:
      "برای پروژه‌های مبهم یا چندنقشی: نقشهٔ گردش کار، نیازها، ریسک‌ها، آزمون‌های پذیرش و برآورد مرحلهٔ اول.",
  },
  {
    label: "ساخت مرحله‌ای",
    description:
      "هر مرحله خروجی، مبلغ و زمان مشخص دارد. نسخهٔ آزمایشی تحویل می‌شود و مغایرت‌های همان مرحله رفع می‌شوند.",
  },
  {
    label: "آزمون و تحویل",
    description:
      "آزمون پذیرش، مستندات، آموزش کاربران و صورت‌جلسهٔ تحویل. کد و دسترسی‌ها طبق قرارداد منتقل می‌شوند.",
  },
  {
    label: "پشتیبانی و بهبود",
    description:
      "در صورت نیاز، بستهٔ ماهانه با سقف ساعت و زمان پاسخ مشخص. قابلیت جدید یا بازطراحی سفارش مستقل دارد.",
  },
] as const;

export const GOOD_FIT = [
  "مسئلهٔ کسب‌وکار روشن است و تصمیم‌گیرنده در دسترس است",
  "برای حل مسئله بودجهٔ واقعی وجود دارد",
  "محتوا، داده یا دسترسی لازم قابل تأمین است",
  "پروژه را می‌توان به مرحله‌های قابل آزمون تقسیم کرد",
  "برای بازبینی و تأیید در طول مسیر وقت گذاشته می‌شود",
] as const;

export const BAD_FIT = [
  "انتظار تضمین فروش یا نتیجهٔ قطعی بدون داده دارید",
  "بودجهٔ واقعی برای مرحلهٔ اول وجود ندارد",
  "محدودهٔ کار نامحدود یا بازبینی بی‌پایان می‌خواهید",
  "تحویل فوری بدون تعریف محدوده و آزمون پذیرش",
  "داده یا محتوای غیرقانونی یا بدون مجوز",
] as const;

export const FOUNDER = {
  name: "دانیال رشیدی",
  role: "بنیان‌گذار نوونو",
  bio: "نوونو را تک‌نفره اداره می‌کند و پروژه‌ها را مستقیم پیش می‌برد: از تحلیل مسئله و طراحی راهکار تا ساخت، آزمایش و تحویل. همکاری با متخصص بیرونی برای بخش‌های حساس، با محدوده و مسئول فنی مشخص انجام می‌شود.",
} as const;

export const HOME_FAQ = [
  {
    q: "قیمت پروژه چطور تعیین می‌شود؟",
    a: "قیمت‌های پایه به دلار آمریکا در صفحهٔ قیمت آمده است. عدد نهایی پس از روشن شدن محدوده، تعداد مرحله‌ها و اتصال‌ها در پیشنهاد نوشته می‌شود. معادل ریالی هم هنگام صدور پیشنهاد و بر اساس نرخ روز اعلام می‌شود.",
  },
  {
    q: "پروژه چقدر طول می‌کشد؟",
    a: "به محدوده و تعداد مرحله‌ها بستگی دارد. بازهٔ هر مرحله پس از تحلیل و با فرض‌های ثبت‌شده اعلام می‌شود؛ عدد قطعی پیش از روشن شدن محدوده داده نمی‌شود.",
  },
  {
    q: "چرا گاهی تحلیل پولی پیشنهاد می‌شود؟",
    a: "وقتی محصول چندنقشی، دارای دادهٔ قدیمی یا اتصال‌های نامشخص است، ساخت مستقیم ریسک دارد. تحلیل پولی خروجی مستقل دارد: نقشهٔ جریان، نیازها، ریسک‌ها، آزمون‌ها و برآورد مرحلهٔ اول.",
  },
  {
    q: "کد، داده و دسترسی‌ها متعلق به کیست؟",
    a: "حدود مالکیت، حق استفادهٔ مجدد، تحویل کد و دسترسی‌ها پیش از شروع در قرارداد روشن می‌شود. هیچ چیز بدون توافق مکتوب منتقل یا نگه داشته نمی‌شود.",
  },
  {
    q: "بعد از تحویل هم همراهی می‌کنید؟",
    a: "بله، به‌صورت اختیاری و ماهانه. بسته‌ها سقف ساعت، زمان پاسخ و گزارش مشخص دارند. قابلیت جدید یا بازطراحی سفارش مستقل دارد.",
  },
  {
    q: "فروش را تضمین می‌کنید؟",
    a: "نه. هیچ‌کس نمی‌تواند فروش را تضمین کند. کار ما ساخت نرم‌افزار قابل استفاده، پایدار و قابل اندازه‌گیری است و نتیجه را فقط تا جایی گزارش می‌کنیم که داده پشتش باشد.",
  },
] as const;

export const FAQ_ITEMS = [
  ...HOME_FAQ,
  {
    q: "با آژانس‌ها هم همکاری می‌کنید؟",
    a: "بله. اجرای فنی سفیدبرچسب برای آژانس‌ها و تیم‌های بازاریابی با دامنه، تأییدکننده و مسئولیت روشن ممکن است.",
  },
  {
    q: "فقط یک مرحلهٔ کوچک هم انجام می‌دهید؟",
    a: "بله. اگر مسئله با یک مرحلهٔ محدودتر حل شود، همان پیشنهاد می‌شود. اصل، تحویل مرحله‌ای قابل آزمون است.",
  },
  {
    q: "آیا سایت فعلی ما باید از اول ساخته شود؟",
    a: "لازم نیست. ابتدا وضعیت فعلی بررسی می‌شود؛ گاهی اصلاح مسیر یا چند مشکل مشخص کم‌هزینه‌تر از بازسازی کامل است.",
  },
] as const;

export const PROOF_LABELS = {
  "case-study": "مطالعه موردی",
  project: "پروژه",
  concept: "نمونه نمایشی",
} as const;

export const ENGAGEMENT_LABELS = {
  client: "پروژهٔ مشتری",
  independent: "محصول مستقل",
} as const;

export const CONCEPT_DISCLAIMER = "نمونه نمایشی، سناریوی مفهومی";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export function toFaDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}

export function jalaliYear(date = new Date()): string {
  const latin = new Intl.DateTimeFormat("fa-IR-u-nu-latn", {
    year: "numeric",
    timeZone: "Asia/Tehran",
  }).format(date);
  return toFaDigits(latin);
}
