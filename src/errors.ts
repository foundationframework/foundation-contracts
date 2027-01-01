/**
 * Foundation error contract — SoT §10.5.
 *
 * Customers see `safe_message` and `support_id` only. Stack traces, internal ports and
 * import errors never cross this boundary (SoT §10.5, §33.5).
 *
 * Ported from Foundation v1 (packages/foundation/contracts/src/errors.ts) -- v2 had no error
 * contract module at all. See foundation-core's `./errors` subpath for the runtime that reads
 * these codes; GAP_AUDIT.md for why this was a real gap.
 */

type TranslationKey = string;

/** From v1's common.ts. */
export interface FoundationMeta {
  request_id: string;
  correlation_id: string;
  contract_version: string;
}

/**
 * Stable machine-readable error codes. The frontend switches on these; it never
 * parses `message`.
 */
export const FOUNDATION_ERROR_CODES = [
  // Session / auth
  "FOUNDATION_SESSION_EXPIRED",
  "FOUNDATION_SESSION_REVOKED",
  "FOUNDATION_REAUTHENTICATION_REQUIRED",
  "FOUNDATION_STEP_UP_REQUIRED",
  "FOUNDATION_NOT_AUTHENTICATED",
  // Context
  "FOUNDATION_COMPANY_NOT_FOUND",
  "FOUNDATION_COMPANY_ACCESS_DENIED",
  "FOUNDATION_NO_COMPANY",
  "FOUNDATION_MEMBERSHIP_REMOVED",
  "FOUNDATION_PRODUCT_NOT_FOUND",
  "FOUNDATION_PRODUCT_GRANT_MISSING",
  "FOUNDATION_PRODUCT_GRANT_SUSPENDED",
  "FOUNDATION_CONTEXT_REVISION_STALE",
  // Authorization
  "FOUNDATION_PERMISSION_DENIED",
  "FOUNDATION_ENTITLEMENT_MISSING",
  "FOUNDATION_POLICY_BLOCKED",
  "FOUNDATION_LIMIT_EXCEEDED",
  // Actions / commands
  "FOUNDATION_ACTION_UNKNOWN",
  "FOUNDATION_ACTION_NOT_IMPLEMENTED",
  "FOUNDATION_ACTION_IDEMPOTENCY_KEY_REQUIRED",
  "FOUNDATION_ACTION_APPROVAL_REQUIRED",
  "FOUNDATION_EXECUTION_NOT_FOUND",
  "FOUNDATION_COMMAND_UNKNOWN",
  "FOUNDATION_COMMAND_INVALID_ARGUMENTS",
  // Data
  "FOUNDATION_VALIDATION_FAILED",
  "FOUNDATION_CONFLICT",
  "FOUNDATION_PRECONDITION_FAILED",
  "FOUNDATION_NOT_FOUND",
  // Customization
  "FOUNDATION_CUSTOMIZATION_VALIDATION_FAILED",
  "FOUNDATION_CUSTOMIZATION_REVISION_CONFLICT",
  // Platform
  "FOUNDATION_SERVICE_DEGRADED",
  "FOUNDATION_SERVICE_UNAVAILABLE",
  "FOUNDATION_RATE_LIMITED",
  "FOUNDATION_UNEXPECTED",
] as const;

export type FoundationErrorCode = (typeof FOUNDATION_ERROR_CODES)[number];

export interface FoundationFieldError {
  /** Dotted path into the submitted payload, e.g. "billing.address.city". */
  field: string;
  code: string;
  message_key: TranslationKey;
  safe_message: string;
}

export interface FoundationErrorBody {
  code: FoundationErrorCode;
  message_key: TranslationKey;
  /** Pre-translated, always customer-safe. Shown when the key is missing client-side. */
  safe_message: string;
  retryable: boolean;
  details: Record<string, unknown>;
  field_errors: FoundationFieldError[];
  /** Correlates a customer report with internal logs, e.g. "SUP-7F2M9". */
  support_id: string;
}

export interface FoundationErrorResponse {
  error: FoundationErrorBody;
  meta: FoundationMeta;
}

/**
 * Which errors a client may retry automatically. Session/permission/validation
 * failures never are — retrying them just burns the user's time.
 */
export const RETRYABLE_ERROR_CODES: readonly FoundationErrorCode[] = [
  "FOUNDATION_SERVICE_DEGRADED",
  "FOUNDATION_SERVICE_UNAVAILABLE",
  "FOUNDATION_RATE_LIMITED",
];

/** Errors that must drive the session state machine rather than a toast (SoT §12.3). */
export const SESSION_ERROR_CODES: readonly FoundationErrorCode[] = [
  "FOUNDATION_SESSION_EXPIRED",
  "FOUNDATION_SESSION_REVOKED",
  "FOUNDATION_REAUTHENTICATION_REQUIRED",
  "FOUNDATION_STEP_UP_REQUIRED",
  "FOUNDATION_NOT_AUTHENTICATED",
];
