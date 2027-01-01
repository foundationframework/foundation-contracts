/**
 * Event contracts — SoT §31, §46.
 *
 * `window` events as a platform bus is a forbidden anti-pattern (SoT §42). This is the
 * only event envelope the Foundation recognises.
 *
 * Ported from Foundation v1 (packages/foundation/contracts/src/events.ts) -- v2 had no event
 * contract module at all. See foundation-core's `./events` subpath for the bus that enforces
 * these rules at runtime.
 */

/** SoT §46 — `<owner>.<resource>.<past-tense-event>`. */
export const EVENT_NAME_PATTERN = /^[a-z][a-z0-9-]*\.[a-z][a-z0-9_-]*\.[a-z][a-z0-9_]*$/;

export function isValidEventName(name: string): boolean {
  return EVENT_NAME_PATTERN.test(name);
}

export interface EventActor {
  type: "user" | "system" | "extension" | "integration";
  id: string;
}

export interface EventResource {
  type: string;
  id: string;
}

/** SoT §31.1. */
export interface FoundationEvent<T = Record<string, unknown>> {
  event_id: string;
  event_type: string;
  event_version: string;
  company_id: string;
  product_id: string;
  actor: EventActor;
  resource?: EventResource;
  occurred_at: string;
  correlation_id: string;
  /** SoT §31.3 — minimal payload. Consumers re-fetch under their own permissions. */
  data: T;
}

/** SoT §31.2 — the topics the Foundation itself subscribes to. */
export const FOUNDATION_EVENT_TYPES = [
  "foundation.customization.published",
  "foundation.dashboard.updated",
  "foundation.navigation.updated",
  "foundation.session.expired",
  "foundation.context.changed",
  "platform.notification.created",
  "platform.notification.read",
  "platform.job.progressed",
  "platform.approval.changed",
  "platform.integration.degraded",
  "platform.product.grant_changed",
  "platform.policy.revised",
  "platform.session.revoked",
] as const;

export type FoundationEventType = (typeof FOUNDATION_EVENT_TYPES)[number];
