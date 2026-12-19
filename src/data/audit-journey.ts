/**
 * Project inquiry journey — one interface for field definitions, Persian
 * UX copy, payload shaping and observable submit states. The page markup,
 * the client state machine and tests read this module; options and
 * normalization stay in the shared lead contract.
 */

import {
  AUDIT_OPTIONS,
  CLIENT_PHONE_UX_MAX,
  labelOf,
  labelsOf,
  leadFieldKey,
  normalizePhone,
  requiredFieldsForStep,
  safeText,
} from "./lead-contract.ts";
import type { AuditOption, LeadOptionGroup } from "./lead-contract.ts";

export type JourneyFieldKind = "text" | "select" | "multiselect" | "textarea";

export interface JourneyField {
  id: string;
  kind: JourneyFieldKind;
  label: string;
  hint?: string;
  placeholder?: string;
  optional?: boolean;
  autocomplete?: string;
  inputmode?: "tel" | "email" | "url" | "text";
  maxlength: number;
  options?: readonly AuditOption[];
  optionGroup?: LeadOptionGroup;
  inputType?: "text" | "tel" | "url" | "email";
  dir?: "ltr";
}

export interface JourneyStep {
  id: string;
  label: string;
  question: string;
  description: string;
  fields: readonly JourneyField[];
}

export const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    id: "lead",
    label: "پروژه",
    question: "دربارهٔ پروژه و کسب‌وکارتان بگویید",
    description:
      "این فرم برای شناخت پروژه است، نه پرسش‌نامه. چند مورد کوتاه کافی است تا گفت‌وگوی اول دقیق‌تر باشد.",
    fields: [
      {
        id: "name",
        kind: "text",
        label: "نام و نام خانوادگی",
        placeholder: "مثلاً: علی رضایی",
        autocomplete: "name",
        maxlength: 80,
        inputType: "text",
      },
      {
        id: "phone",
        kind: "text",
        label: "شماره تماس",
        placeholder: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
        hint: "ارقام فارسی یا لاتین هر دو درست است.",
        autocomplete: "tel",
        inputmode: "tel",
        maxlength: 24,
        inputType: "tel",
      },
      {
        id: "business_name",
        kind: "text",
        label: "نام کسب‌وکار یا تیم",
        placeholder: "مثلاً: آموزشگاه آوا",
        autocomplete: "organization",
        maxlength: 120,
        inputType: "text",
      },
      {
        id: "email",
        kind: "text",
        label: "ایمیل",
        placeholder: "name@example.com",
        hint: "اختیاری؛ برای ارسال مستندات.",
        optional: true,
        autocomplete: "email",
        inputmode: "email",
        dir: "ltr",
        maxlength: 120,
        inputType: "email",
      },
      {
        id: "website",
        kind: "text",
        label: "وب‌سایت یا صفحهٔ کسب‌وکار",
        placeholder: "مثلاً: example.com یا instagram.com/…",
        hint: "اختیاری؛ اگر نشانی عمومی دارید.",
        optional: true,
        inputmode: "url",
        dir: "ltr",
        maxlength: 200,
        inputType: "url",
      },
      {
        id: "industry",
        kind: "select",
        label: "حوزهٔ کسب‌وکار",
        placeholder: "انتخاب کنید",
        maxlength: 40,
        options: AUDIT_OPTIONS.industry,
        optionGroup: "industry",
      },
      {
        id: "requested_service",
        kind: "select",
        label: "چه نوع پروژه‌ای مد نظر دارید؟",
        placeholder: "انتخاب کنید",
        hint: "نزدیک‌ترین گزینه کافی است؛ در گفت‌وگو دقیق‌تر می‌شود.",
        maxlength: 60,
        options: AUDIT_OPTIONS.needs,
        optionGroup: "needs",
      },
      {
        id: "project_scope",
        kind: "select",
        label: "محدودهٔ کار در چه مرحله‌ای است؟",
        placeholder: "انتخاب کنید",
        maxlength: 40,
        options: AUDIT_OPTIONS.scope,
        optionGroup: "scope",
      },
      {
        id: "budget_range",
        kind: "select",
        label: "بودجهٔ تقریبی پروژه",
        placeholder: "انتخاب کنید",
        hint: "به دلار آمریکا؛ عدد دقیق در پیشنهاد مشخص می‌شود.",
        maxlength: 40,
        options: AUDIT_OPTIONS.budgetRanges,
        optionGroup: "budgetRanges",
      },
      {
        id: "timeline",
        kind: "select",
        label: "چه زمانی می‌خواهید شروع کنیم؟",
        placeholder: "انتخاب کنید",
        maxlength: 40,
        options: AUDIT_OPTIONS.timeline,
        optionGroup: "timeline",
      },
      {
        id: "details",
        kind: "textarea",
        label: "کوتاه بگویید چه مسئله‌ای را باید حل کنیم؟",
        placeholder: "وضعیت فعلی، محدودیت‌ها و خروجی مورد انتظار",
        hint: "حداقل ۱۰ نویسه. جزئیات حساس یا رمز ورود را نفرستید.",
        maxlength: 600,
      },
    ],
  },
];

export const JOURNEY_FIELDS: readonly JourneyField[] = JOURNEY_STEPS.flatMap((s) => s.fields);

export const JOURNEY_STATIONS: readonly { id: string; label: string }[] = JOURNEY_STEPS.map(
  ({ id, label }) => ({ id, label }),
);

export { requiredFieldsForStep };

export const FIELD_ERROR_COPY: Record<string, Record<string, string>> = {
  name: {
    required: "نام و نام خانوادگی را وارد کنید",
    too_short: "نام کوتاه است",
    too_long: "نام خیلی طولانی است",
  },
  phone: { required: "شماره تماس را وارد کنید", invalid: "شماره تماس را کامل وارد کنید" },
  email: { invalid: "ایمیل معتبر وارد کنید", too_long: "ایمیل خیلی طولانی است" },
  website: { too_long: "نشانی خیلی طولانی است" },
  business_name: {
    required: "نام کسب‌وکار یا تیم را وارد کنید",
    too_long: "نام کسب‌وکار خیلی طولانی است",
  },
  industry: { required: "یک حوزهٔ فعالیت انتخاب کنید" },
  requested_service: { required: "یک گزینه انتخاب کنید" },
  project_scope: { required: "محدودهٔ کار را انتخاب کنید" },
  budget_range: { required: "یک بازهٔ بودجه انتخاب کنید" },
  timeline: { required: "زمان شروع را انتخاب کنید" },
  details: {
    required: "کوتاه توضیح دهید چه مسئله‌ای را باید حل کنیم",
    too_short: "کمی بیشتر توضیح دهید (حداقل ۱۰ نویسه)",
    too_long: "توضیح خیلی طولانی است",
  },
};

export function errorCopyFor(fieldId: string, key: string): string {
  return FIELD_ERROR_COPY[fieldId]?.[key] ?? "";
}

export const CLIENT_PHONE_MAX = CLIENT_PHONE_UX_MAX;

export function validateJourneyField(fieldId: string, value: string): string {
  if (fieldId === "phone" && leadFieldKey(fieldId, value) === "" && value.trim() !== "") {
    return normalizePhone(value.trim()).length > CLIENT_PHONE_UX_MAX ? "invalid" : "";
  }
  return leadFieldKey(fieldId, value);
}

export interface JourneyValues {
  [fieldId: string]: string | string[];
}

export interface JourneyAttribution {
  landing_page?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  first_seen_at?: string;
}

export function buildJourneyPayload(
  values: JourneyValues,
  submissionId: string,
  honeypot: string,
  attribution: JourneyAttribution,
): Record<string, unknown> {
  const optional = (id: string): string | undefined => {
    const raw = values[id];
    const text = Array.isArray(raw) ? "" : String(raw ?? "").trim();
    return text === "" ? undefined : text;
  };
  return {
    submission_id: submissionId,
    company_website: honeypot,
    name: String(values.name ?? "").trim(),
    phone: normalizePhone(String(values.phone ?? "")),
    email: optional("email"),
    business_name: optional("business_name"),
    industry: String(values.industry ?? ""),
    website: optional("website"),
    requested_service: String(values.requested_service ?? ""),
    project_scope: String(values.project_scope ?? ""),
    budget_range: String(values.budget_range ?? ""),
    timeline: String(values.timeline ?? ""),
    details: String(values.details ?? "").trim(),
    attribution: {
      landing_page: attribution.landing_page,
      referrer: attribution.referrer,
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      utm_content: attribution.utm_content,
      utm_term: attribution.utm_term,
      first_seen_at: attribution.first_seen_at,
    },
  };
}

export type JourneyPhase =
  | "idle"
  | "unconfigured"
  | "validating"
  | "rate"
  | "validation"
  | "network"
  | "offline"
  | "delivery"
  | "done";

export function phaseAfterDelivery(rateLimited: boolean): JourneyPhase {
  return rateLimited ? "rate" : "delivery";
}

export { labelOf, labelsOf, safeText };
