/**
 * Project inquiry contract — the single shared module for option ids,
 * Persian labels, limits, digits/phone normalization and delivery-safe
 * rendering. Pure TypeScript (no DOM/fetch/Node imports) so pages, client
 * scripts and node tests exercise the same vocabulary.
 */

import { SERVICE_OPTIONS } from "./service-catalog.ts";

export interface AuditOption {
  id: string;
  label: string;
}

export const AUDIT_OPTIONS = {
  industry: [
    { id: "education", label: "آموزشگاه، نشر یا محصول آموزشی" },
    { id: "industrial", label: "تولید، صنعت یا پخش" },
    { id: "wholesale_b2b", label: "عمده‌فروشی و B2B" },
    { id: "ecommerce", label: "فروشگاه اینترنتی" },
    { id: "services", label: "خدمات تخصصی" },
    { id: "agency", label: "آژانس یا تیم بازاریابی" },
    { id: "technology", label: "شرکت فناوری یا محصول نرم‌افزاری" },
    { id: "other", label: "سایر" },
  ],
  needs: SERVICE_OPTIONS,
  scope: [
    { id: "discovery_only", label: "فقط تحلیل و طراحی راهکار" },
    { id: "new_product", label: "ساخت محصول یا سامانهٔ جدید" },
    { id: "redesign", label: "بازطراحی یا بهبود محصول موجود" },
    { id: "add_module", label: "افزودن ماژول یا اتصال به محصول موجود" },
    { id: "ongoing", label: "پشتیبانی و بهبود مستمر" },
    { id: "not_sure", label: "هنوز مشخص نیست" },
  ],
  budgetRanges: [
    { id: "under_100", label: "کمتر از ۱۰۰ دلار" },
    { id: "100_300", label: "۱۰۰ تا ۳۰۰ دلار" },
    { id: "300_600", label: "۳۰۰ تا ۶۰۰ دلار" },
    { id: "600_1200", label: "۶۰۰ تا ۱٬۲۰۰ دلار" },
    { id: "over_1200", label: "بیش از ۱٬۲۰۰ دلار" },
    { id: "not_sure", label: "هنوز مشخص نیست" },
  ],
  timeline: [
    { id: "asap", label: "هرچه زودتر" },
    { id: "next_month", label: "طی یک ماه آینده" },
    { id: "one_to_three_months", label: "یک تا سه ماه آینده" },
    { id: "exploring", label: "فعلاً در حال بررسی هستم" },
  ],
} as const satisfies Record<string, readonly AuditOption[]>;

export type LeadOptionGroup = keyof typeof AUDIT_OPTIONS;

const idsOf = (group: LeadOptionGroup): readonly string[] => AUDIT_OPTIONS[group].map((o) => o.id);

export const LEAD_ENUMS = {
  industries: idsOf("industry"),
  needs: idsOf("needs"),
  scopes: idsOf("scope"),
  budgetRanges: idsOf("budgetRanges"),
  timelines: idsOf("timeline"),
} as const;

export const LEAD_LIMITS = {
  name: 80,
  phone: 24,
  email: 120,
  businessName: 120,
  website: 200,
  details: 600,
  landingPage: 500,
  referrer: 500,
  utm: 200,
  firstSeenAt: 40,
} as const;

export const LEAD_HONEYPOT_FIELD = "company_website";
export const LEAD_UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function labelOf(group: LeadOptionGroup, id: string): string {
  return AUDIT_OPTIONS[group].find((option) => option.id === id)?.label ?? id;
}

export function labelsOf(group: LeadOptionGroup, ids: unknown): string {
  if (!Array.isArray(ids)) return labelOf(group, String(ids ?? ""));
  return ids.map((id) => labelOf(group, String(id))).join("، ");
}

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(AR_DIGITS.indexOf(digit)));
}

export function normalizePhone(input: string): string {
  const digits = normalizeDigits(input).replace(/[^\d+]/g, "");
  return digits.startsWith("+") ? `+${digits.replace(/\+/g, "")}` : digits;
}

export function normalizeText(input: string): string {
  return input.trim().replace(/\s+/g, " ");
}

export function normalizeEmail(input: string): string {
  return normalizeText(input).toLowerCase();
}

export function normalizePlain(input: string): string {
  return input.trim();
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function leadFieldKey(fieldId: string, value: string): string {
  const trimmed = value.trim();
  switch (fieldId) {
    case "name":
      if (trimmed === "") return "required";
      if (trimmed.length < 2) return "too_short";
      if (trimmed.length > LEAD_LIMITS.name) return "too_long";
      return "";
    case "phone": {
      const digits = normalizePhone(trimmed);
      if (trimmed === "") return "required";
      if (digits.replace(/^\+/, "").replace(/\D/g, "").length < 10) return "invalid";
      return "";
    }
    case "email":
      if (trimmed === "") return "";
      if (trimmed.length > LEAD_LIMITS.email) return "too_long";
      if (!EMAIL_PATTERN.test(trimmed)) return "invalid";
      return "";
    case "website":
      if (trimmed === "") return "";
      if (trimmed.length > LEAD_LIMITS.website) return "too_long";
      return "";
    case "business_name":
      if (trimmed === "") return "";
      if (trimmed.length > LEAD_LIMITS.businessName) return "too_long";
      return "";
    case "details":
      if (trimmed === "") return "required";
      if (trimmed.length < 10) return "too_short";
      if (trimmed.length > LEAD_LIMITS.details) return "too_long";
      return "";
    default:
      return "";
  }
}

export const CLIENT_PHONE_UX_MAX = 15;

export function leadPhoneUxKey(digits: string): string {
  return digits.length > CLIENT_PHONE_UX_MAX ? "invalid" : "";
}

export function requiredFieldsForStep(stepId: string): readonly string[] {
  switch (stepId) {
    case "lead":
      return [
        "name",
        "phone",
        "business_name",
        "industry",
        "requested_service",
        "project_scope",
        "budget_range",
        "timeline",
        "details",
      ];
    default:
      return [];
  }
}

export function honeypotTriggered(body: Record<string, unknown>): boolean {
  const value = body[LEAD_HONEYPOT_FIELD];
  if (value === undefined || value === null) return false;
  if (typeof value === "string") return value.trim() !== "";
  return true;
}

/** Strip markup from lead-controlled text before it lands in an HTML email. */
export function safeText(value: string): string {
  return value.replace(/[<>]/g, "");
}

/** Flat key → rendered Persian-safe string map for one validated lead. */
export function leadRows(
  lead: Record<string, unknown>,
  attribution?: Record<string, unknown>,
): Record<string, string> {
  const str = (v: unknown): string => (typeof v === "string" ? v : String(v ?? ""));
  return {
    submission_id: safeText(str(lead.submission_id)),
    name: safeText(str(lead.name)),
    phone: safeText(str(lead.phone)),
    email: safeText(str(lead.email)),
    business_name: safeText(str(lead.business_name)),
    industry: safeText(labelOf("industry", str(lead.industry))),
    website: safeText(str(lead.website)),
    requested_service: safeText(labelOf("needs", str(lead.requested_service))),
    project_scope: safeText(labelOf("scope", str(lead.project_scope))),
    budget_range: safeText(labelOf("budgetRanges", str(lead.budget_range))),
    timeline: safeText(labelOf("timeline", str(lead.timeline))),
    project_details: safeText(str(lead.details)),
    landing_page: safeText(str(attribution?.landing_page)),
    referrer: safeText(str(attribution?.referrer)),
    utm_source: safeText(str(attribution?.utm_source)),
    utm_medium: safeText(str(attribution?.utm_medium)),
    utm_campaign: safeText(str(attribution?.utm_campaign)),
  };
}
