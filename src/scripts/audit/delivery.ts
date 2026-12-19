/**
 * Web3Forms delivery — one explicit POST per user action.
 *
 * The site is static: the browser validates the lead and posts it to
 * Web3Forms. The caller's double-submit guard plus this single-attempt
 * policy means one click cannot create two requests. If a request fails
 * or times out, the draft and stable submission_id survive and the
 * visitor chooses to retry explicitly; the retry carries the same id.
 *
 * Web3Forms `{ success: true }` confirms provider acceptance, not inbox
 * delivery. That distinction is stated in the UI and in the thank-you copy.
 */

import { leadRows, safeText } from "../../data/lead-contract.ts";
import type { AuditConfig } from "./index.ts";

export interface DeliveryOutcome {
  ok: boolean;
  rateLimited?: boolean;
}

export function buildWeb3FormsBody(
  payload: Record<string, unknown>,
  config: AuditConfig,
  attempt = 1,
): Record<string, string> {
  const rows = leadRows(payload, payload.attribution as Record<string, unknown> | undefined);
  const attribution = payload.attribution as Record<string, string> | undefined;
  return {
    access_key: config.web3formsKey,
    subject: `درخواست پروژه: ${rows.business_name || rows.name}`,
    submitted_at: new Date().toISOString(),
    delivery_attempt: String(attempt),
    submission_id: rows.submission_id,
    name: rows.name,
    phone: rows.phone,
    email: rows.email,
    business_name: rows.business_name,
    industry: rows.industry,
    website: rows.website,
    requested_service: rows.requested_service,
    project_scope: rows.project_scope,
    budget_range: rows.budget_range,
    timeline: rows.timeline,
    project_details: rows.project_details,
    landing_page: safeText(String(attribution?.landing_page ?? "")),
    referrer: safeText(String(attribution?.referrer ?? "")),
    utm_source: safeText(String(attribution?.utm_source ?? "")),
    utm_medium: safeText(String(attribution?.utm_medium ?? "")),
    utm_campaign: safeText(String(attribution?.utm_campaign ?? "")),
    botcheck: "",
  };
}

export async function deliverLead(
  payload: Record<string, unknown>,
  config: AuditConfig,
  attempt = 1,
): Promise<DeliveryOutcome> {
  const body = buildWeb3FormsBody(payload, config, attempt);
  try {
    const result = await fetch(config.web3formsUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(12_000),
    });
    let accepted = false;
    try {
      const parsed = (await result.json()) as { success?: boolean };
      accepted = result.ok && parsed?.success === true;
    } catch {
      accepted = false;
    }
    if (accepted) return { ok: true };
    return { ok: false, rateLimited: result.status === 429 };
  } catch {
    return { ok: false };
  }
}
