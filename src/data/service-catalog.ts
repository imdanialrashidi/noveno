/**
 * Public service vocabulary shared by the services pages, pricing, and the
 * project inquiry form. IDs are stable; labels are the only display copy.
 */

export const SERVICE_OPTIONS = [
  { id: "education_platform", label: "پلتفرم آموزشی و اشتراک" },
  { id: "industrial_b2b", label: "سامانهٔ صنعتی، پخش و B2B" },
  { id: "custom_software", label: "نرم‌افزار اختصاصی وب یا موبایل" },
  { id: "ecommerce_automation", label: "فروشگاه اینترنتی و اتوماسیون" },
  { id: "acquisition_system", label: "سیستم جذب و مدیریت سرنخ" },
  { id: "agency_partnership", label: "همکاری فنی با آژانس" },
  { id: "maintenance_support", label: "پشتیبانی و بهبود مستمر" },
  { id: "discovery", label: "تحلیل و طراحی راهکار" },
  { id: "not_sure", label: "هنوز مطمئن نیستم" },
] as const;

export type ServiceKey = (typeof SERVICE_OPTIONS)[number]["id"];

export const SERVICE_IDS: readonly ServiceKey[] = SERVICE_OPTIONS.map((option) => option.id);

export function serviceLabel(id: string): string {
  return SERVICE_OPTIONS.find((option) => option.id === id)?.label ?? id;
}
