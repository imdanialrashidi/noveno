/**
 * Audit journey state machine (plan §5.4, DESIGN §11) — framework-free.
 *
 * - Draft: persisted to sessionStorage (`noveno:audit:draft`) on every
 *   change; restored on load (reload-safe journey); cleared only after a
 *   confirmed Web3Forms delivery success.
 * - submission_id: `crypto.randomUUID()` minted at journey start, stable
 *   across retries; a genuinely new journey gets a new id. The id rides in
 *   the Web3Forms email so duplicate messages can be recognized.
 * - Attribution: read from the session-scoped capture (`noveno:attribution`,
 *   first page of the session) at journey start, falling back to a local
 *   capture — independent of analytics delivery.
 * - Submit: single in-flight guard; the browser validates the values and
 *   posts the sanitized payload straight to Web3Forms (GitHub Pages is
 *   static — there is no server boundary). The journey completes only
 *   when Web3Forms confirms success ({ success: true }): then and only
 *   then → audit_submitted → draft cleared → done marker →
 *   /audit/thank-you.
 * - Delivery failure (network/timeout/non-2xx/success:false/429): stay on
 *   /audit, keep the draft + submission_id, show a truthful recoverable
 *   banner (with direct-contact fallback), allow retry. Never present a
 *   false success.
 * - Client validation is the only validation; Web3Forms delivery is the
 *   completion gate.
 */

import {
  JOURNEY_STEPS,
  errorCopyFor,
  phaseAfterDelivery,
  requiredFieldsForStep,
  validateJourneyField,
  buildJourneyPayload,
} from "../../data/audit-journey.ts";
import { SERVICE_IDS } from "../../data/service-catalog.ts";
import { track } from "../analytics.ts";
import { toFaDigits } from "../../data/site.ts";
import {
  DONE_KEY,
  applyDraftToDom,
  captureAttributionNow,
  clearDraft,
  createDraft,
  fillSummary,
  readDraft,
  writeDraft,
} from "./draft.ts";
import type { Draft } from "./draft.ts";
import { deliverLead } from "./delivery.ts";

export interface AuditConfig {
  web3formsKey: string;
  web3formsUrl: string;
}

/* ------------------------------------------------------------------ */
/* Element handles                                                      */
/* ------------------------------------------------------------------ */

interface Handles {
  form: HTMLFormElement;
  sections: HTMLElement[];
  counter: HTMLElement | null;
  currentLabel: HTMLElement | null;
  bar: HTMLElement | null;
  counterMobile: HTMLElement | null;
  currentMobile: HTMLElement | null;
  barMobile: HTMLElement | null;
  announce: HTMLElement | null;
  banner: HTMLElement | null;
  bannerBlocks: Record<string, HTMLElement>;
  back: HTMLButtonElement | null;
  next: HTMLButtonElement | null;
  summary: HTMLElement | null;
}

/* ------------------------------------------------------------------ */
/* Validation UX (client-side only — server is authoritative)          */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Main controller                                                      */
/* ------------------------------------------------------------------ */

export function initAudit(config: AuditConfig): void {
  const form = document.getElementById("audit-form") as HTMLFormElement | null;
  if (!form) return;
  const root = form;

  const handles: Handles = {
    form: root,
    sections: [...form.querySelectorAll<HTMLElement>("[data-step-section]")],
    counter: document.querySelector<HTMLElement>("[data-stepper-counter]"),
    currentLabel: document.querySelector<HTMLElement>("[data-stepper-current]"),
    bar: document.querySelector<HTMLElement>("[data-stepper-bar]"),
    counterMobile: document.querySelector<HTMLElement>("[data-stepper-counter-mobile]"),
    currentMobile: document.querySelector<HTMLElement>("[data-stepper-current-mobile]"),
    barMobile: document.querySelector<HTMLElement>("[data-stepper-bar-mobile]"),
    announce: document.getElementById("step-announce"),
    banner: document.getElementById("audit-banner"),
    bannerBlocks: Object.fromEntries(
      [...document.querySelectorAll<HTMLElement>("[data-banner]")].map((el) => [
        el.getAttribute("data-banner"),
        el,
      ]),
    ),
    back: document.getElementById("audit-back") as HTMLButtonElement | null,
    next: document.getElementById("audit-next") as HTMLButtonElement | null,
    summary: document.getElementById("audit-summary"),
  };

  const totalSteps = handles.sections.length;
  let draft = readDraft();
  let currentStep = draft?.step ?? 1;
  let renderedStep = currentStep;
  let submitting = false;
  let deliveryAttempt = 0;

  function ensureDraft(): Draft {
    if (!draft) {
      draft = createDraft();
      currentStep = draft.step;
      writeDraft(draft);
    }
    return draft;
  }

  function fieldValue(fieldId: string): string {
    const el = document.getElementById(fieldId) as HTMLInputElement | HTMLSelectElement | null;
    return el ? el.value : "";
  }

  function multiselectValue(fieldId: string): string[] {
    return [...root.querySelectorAll<HTMLButtonElement>(`[data-chip][data-group="${fieldId}"]`)]
      .filter((chip) => chip.getAttribute("aria-checked") === "true")
      .map((chip) => chip.getAttribute("data-chip") ?? "");
  }

  function saveValues(): void {
    ensureDraft();
    if (!draft) return;
    for (const section of handles.sections) {
      for (const field of section.querySelectorAll<HTMLElement>("[data-save]")) {
        const fieldId = field.getAttribute("data-save");
        if (!fieldId) continue;
        if (field.hasAttribute("data-multiselect")) {
          draft.values[fieldId] = multiselectValue(fieldId);
        } else {
          draft.values[fieldId] = fieldValue(fieldId);
        }
      }
    }
    writeDraft(draft);
  }

  function stepIndex(): number {
    return Math.min(Math.max(currentStep, 1), totalSteps);
  }

  function renderStep(): void {
    const current = stepIndex();
    if (draft) draft.step = current;

    handles.sections.forEach((section, index) => {
      section.hidden = index + 1 !== current;
    });

    if (handles.counter)
      handles.counter.textContent = `مرحله ${toFaDigits(current)} از ${toFaDigits(totalSteps)}`;
    if (handles.currentLabel) handles.currentLabel.textContent = JOURNEY_STEPS[current - 1]?.label ?? "";
    if (handles.bar) handles.bar.style.width = `${((current - 1) / totalSteps) * 100}%`;

    if (handles.counterMobile)
      handles.counterMobile.textContent = `مرحله ${toFaDigits(current)} از ${toFaDigits(totalSteps)}`;
    if (handles.currentMobile) handles.currentMobile.textContent = JOURNEY_STEPS[current - 1]?.label ?? "";
    if (handles.barMobile) handles.barMobile.style.width = `${((current - 1) / totalSteps) * 100}%`;

    if (handles.announce) {
      // Single-screen form: there is no step to announce. The section
      // heading is already the first thing in the landmark order.
      handles.announce.textContent =
        totalSteps > 1
          ? `مرحله ${toFaDigits(current)} از ${toFaDigits(totalSteps)}: ${JOURNEY_STEPS[current - 1]?.label ?? ""}`
          : "";
    }

    if (handles.summary) {
      if (current === totalSteps) {
        fillSummary(draft);
        handles.summary.hidden = false;
      } else {
        handles.summary.hidden = true;
      }
    }

    if (handles.back) handles.back.hidden = current === 1;
    if (handles.next) {
      const last = current === totalSteps;
      handles.next.textContent = last ? "ثبت درخواست پروژه" : "بعدی";
      handles.next.setAttribute("data-last", last ? "true" : "false");
    }

    const heading = document.getElementById(`step-${JOURNEY_STEPS[current - 1]?.id}-title`);
    if (heading && renderedStep !== current) {
      (heading as HTMLElement).focus({ preventScroll: true });
    }
    renderedStep = current;
  }

  function showBanner(kind: string | null): void {
    if (!handles.banner) return;
    for (const [key, block] of Object.entries(handles.bannerBlocks)) {
      block.hidden = key !== kind;
    }
    handles.banner.hidden = kind === null;
  }

  function showFieldError(fieldId: string, key: string): void {
    const errorEl = document.getElementById(`${fieldId}-error`);
    const input = document.getElementById(fieldId) as HTMLElement | null;
    if (!errorEl) return;
    const copy = errorCopyFor(fieldId, key);
    const textEl = errorEl.querySelector<HTMLElement>("[data-error-text]");
    if (textEl) textEl.textContent = copy;
    errorEl.hidden = !copy;
    if (input) input.setAttribute("aria-invalid", copy ? "true" : "false");
    if (input && copy) {
      const describedBy = new Set(
        (input.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean),
      );
      describedBy.add(`${fieldId}-error`);
      input.setAttribute("aria-describedby", [...describedBy].join(" "));
    }
  }

  function clearFieldError(fieldId: string): void {
    const errorEl = document.getElementById(`${fieldId}-error`);
    const input = document.getElementById(fieldId) as HTMLElement | null;
    if (errorEl) {
      const textEl = errorEl.querySelector<HTMLElement>("[data-error-text]");
      if (textEl) textEl.textContent = "";
      errorEl.hidden = true;
    }
    if (input) {
      input.removeAttribute("aria-invalid");
      const describedBy = (input.getAttribute("aria-describedby") ?? "")
        .split(/\s+/)
        .filter((id) => id !== `${fieldId}-error`);
      if (describedBy.length > 0) input.setAttribute("aria-describedby", describedBy.join(" "));
      else input.removeAttribute("aria-describedby");
    }
  }

  function validateStep(stepId: string): boolean {
    const required = requiredFieldsForStep(stepId);
    const step = JOURNEY_STEPS.find((entry) => entry.id === stepId);
    const fieldIds = step?.fields.map((field) => field.id) ?? required;
    let valid = true;
    for (const fieldId of fieldIds) {
      const value = fieldValue(fieldId);
      const isRequired = required.includes(fieldId);
      if (isRequired && value.trim() === "") {
        showFieldError(fieldId, "required");
        valid = false;
        continue;
      }
      // Optional fields are still validated when present (email shape, length).
      const key = validateJourneyField(fieldId, value);
      if (key) {
        showFieldError(fieldId, key);
        valid = false;
      } else {
        clearFieldError(fieldId);
      }
    }
    if (!valid) {
      showBanner("validation");
      const firstInvalid = fieldIds.find((id) => {
        const el = document.getElementById(id);
        return el && el.getAttribute("aria-invalid") === "true";
      });
      const target = firstInvalid ? document.getElementById(firstInvalid) : null;
      target?.focus();
    }
    return valid;
  }

  let started = false;

  function markStarted(): void {
    if (!started) {
      started = true;
      track("audit_started");
    }
  }

  function goBack(): void {
    if (!draft || draft.step <= 1) return;
    saveValues();
    draft.step -= 1;
    currentStep = draft.step;
    writeDraft(draft);
    showBanner(null);
    renderStep();
  }

  function goNext(): void {
    ensureDraft();
    if (!draft) return;
    const current = JOURNEY_STEPS[draft.step - 1];
    if (!current) return;
    saveValues();
    if (!validateStep(current.id)) return;
    if (draft.step >= totalSteps) {
      void submit();
      return;
    }
    markStarted();
    track("audit_step_completed", { step: String(draft.step) });
    draft.step += 1;
    currentStep = draft.step;
    writeDraft(draft);
    showBanner(null);
    renderStep();
  }

  function buildPayload(): Record<string, unknown> {
    const d = ensureDraft();
    const values = d.values as Record<string, string | string[]>;
    const attribution = d.attribution ?? captureAttributionNow();
    const honeypot = root.querySelector<HTMLInputElement>("[data-honeypot]");
    return buildJourneyPayload(
      values,
      d.submission_id,
      honeypot?.value ?? "",
      attribution as unknown as Record<string, string>,
    );
  }

  function setSubmitting(active: boolean): void {
    submitting = active;
    if (!handles.next) return;
    handles.next.disabled = active;
    handles.next.setAttribute("aria-busy", String(active));
    if (active) {
      handles.next.innerHTML =
        '<span aria-hidden="true" class="inline-block h-4 w-4 rounded-full border-2 border-on-primary/40 border-t-on-primary animate-spin"></span>در حال ارسال…';
    } else {
      const last = handles.next.getAttribute("data-last") === "true";
      handles.next.textContent = last ? "ثبت درخواست پروژه" : "بعدی";
    }
  }

  async function submit(): Promise<void> {
    // Double-submit guard covers the whole delivery window (setSubmitting
    // before the request, cleared only on failure paths; onSuccess navigates
    // away). A second click while `deliverLead` is in-flight is a no-op —
    // its bounded 2-attempt loop is the retry contract.
    if (submitting) return;
    // Honeypot: a filled hidden field means a script, not a person. Drop it
    // silently (no banner, no delivery) so the bot gets no feedback.
    if (root.querySelector<HTMLInputElement>("[data-honeypot]")?.value.trim()) return;
    if (!config.web3formsKey) {
      showBanner("unconfigured");
      return;
    }
    const current = JOURNEY_STEPS[stepIndex() - 1];
    if (!current || !validateStep(current.id)) return;

    showBanner(null);
    setSubmitting(true);
    try {
      const payload = buildPayload();
      deliveryAttempt += 1;
      const delivered = await deliverLead(payload, config, deliveryAttempt);
      if (!delivered.ok) {
        showBanner(phaseAfterDelivery(delivered.rateLimited === true));
        setSubmitting(false);
        return;
      }
      await onSuccess(payload);
    } catch {
      showBanner(navigator.onLine === false ? "offline" : "network");
      setSubmitting(false);
    }
  }

  async function onSuccess(payload: Record<string, unknown>): Promise<void> {
    track("audit_submitted");
    clearDraft();
    try {
      sessionStorage.setItem(DONE_KEY, String(payload.submission_id ?? ""));
    } catch {
      /* noop */
    }
    window.location.assign("/audit/thank-you");
  }

  form.addEventListener("input", () => {
    ensureDraft();
    saveValues();
    showBanner(null);
  });

  form.addEventListener("change", (event) => {
    const target = event.target as HTMLElement;
    const fieldId = target.getAttribute("data-save") ?? target.id;
    if (fieldId) clearFieldError(fieldId);
    saveValues();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    goNext();
  });

  /* Single-screen form: Enter in a text field submits, the way a form
     is expected to behave. Select/textarea keep their native Enter
     (option commit / newline) and the submit guard makes a double
     invocation harmless. */
  form.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    const target = event.target as HTMLElement | null;
    const tag = target?.tagName;
    if (tag === "SELECT" || tag === "TEXTAREA" || target?.getAttribute("role") === "button") return;
    event.preventDefault();
    goNext();
  });

  for (const input of root.querySelectorAll<HTMLElement>("[data-save]")) {
    input.addEventListener("blur", () => {
      const fieldId = input.getAttribute("data-save");
      if (!fieldId) return;
      const key = validateJourneyField(fieldId, fieldValue(fieldId));
      if (key) showFieldError(fieldId, key);
      else clearFieldError(fieldId);
      saveValues();
    });
  }

  for (const chip of root.querySelectorAll<HTMLButtonElement>("[data-chip]")) {
    chip.addEventListener("click", () => {
      const checked = chip.getAttribute("aria-checked") === "true";
      chip.setAttribute("aria-checked", String(!checked));
      saveValues();
      const group = chip.getAttribute("data-group");
      if (group) clearFieldError(group);
    });
    chip.addEventListener("keydown", (event) => {
      const groupEl = chip.closest<HTMLElement>("[data-chip-group]");
      if (!groupEl) return;
      const chips = [...groupEl.querySelectorAll<HTMLButtonElement>("[data-chip]")];
      const index = chips.indexOf(chip);
      const isRtl = getComputedStyle(chip).direction === "rtl";
      let next = -1;
      switch (event.key) {
        case "ArrowRight":
          next = isRtl ? index - 1 : index + 1;
          break;
        case "ArrowLeft":
          next = isRtl ? index + 1 : index - 1;
          break;
        case "ArrowDown":
          next = index + 1;
          break;
        case "ArrowUp":
          next = index - 1;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = chips.length - 1;
          break;
        default:
          return;
      }
      if (next < 0) next = chips.length - 1;
      if (next >= chips.length) next = 0;
      event.preventDefault();
      chips[next]?.focus();
    });
  }

  handles.back?.addEventListener("click", goBack);
  handles.next?.addEventListener("click", () => {
    goNext();
  });

  for (const retry of document.querySelectorAll<HTMLButtonElement>("[data-retry]")) {
    retry.addEventListener("click", () => {
      showBanner(null);
      void submit();
    });
  }

  window.addEventListener("offline", () => {
    if (!submitting) showBanner("offline");
  });
  window.addEventListener("online", () => {
    if (handles.bannerBlocks.offline && !handles.bannerBlocks.offline.hidden) showBanner(null);
  });

  if (draft) {
    applyDraftToDom(draft, root);
  }

  // Service CTAs deep-link here with ?service=<id>; preselect the matching
  // inquiry option and persist it in the same draft. Unknown ids are ignored.
  try {
    const requested = new URLSearchParams(location.search).get("service") ?? "";
    if ((SERVICE_IDS as readonly string[]).includes(requested)) {
      const select = document.getElementById("requested_service") as HTMLSelectElement | null;
      if (select) select.value = requested;
      const current = ensureDraft();
      current.values.requested_service = requested;
      writeDraft(current);
    }
  } catch {
    /* URL parsing/storage unavailable — the visitor can still choose manually */
  }

  renderStep();
  if (handles.next) handles.next.disabled = false;
  showBanner(null);
}
