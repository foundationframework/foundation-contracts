// @ottili/foundation-contracts — subpath "./problem"
//
// EXPAND pass of p9-foundation-ui-r3-02. The Problem document is the single failure surface
// every Foundation operation returns (chapter 18, ADR-0009), but the Foundation facade had no
// subpath for it: consumers reached straight into `@ottili/contracts-core/problem`, which is a
// provider-domain edge the facade is supposed to own. This module re-exports the vocabulary
// under Foundation names and adds the two helpers the shell actually needs:
//
//   1. `problemFromResponse` — turn a fetch Response into a Problem, deriving `request_id` from
//      the response header so the shell can correlate UI error to log line without the caller
//      passing it twice.
//   2. `isRetryableProblem` — the retryability decision, derived from the closed taxonomy in
//      `@ottili/contracts-core/problem`, never passed in by the caller.
//
// The taxonomy itself stays with `@ottili/contracts-core/problem`; this facade adds nothing of
// its own, exactly as the `./commands` and `./message-catalogue` facades do.

import {
  PROBLEM_TYPE_BASE,
  PROBLEM_V1_SCHEMA,
  problem,
  problemFromResponse as coreProblemFromResponse,
  isRetryableProblem as coreIsRetryable,
  validateProblem,
  PROBLEM_CODE_OPTIONS,
} from '@ottili/contracts-core/problem';
import type { Problem, ProblemProblemCode } from '@ottili/contracts-core/problem';

export type { Problem, ProblemProblemCode } from '@ottili/contracts-core/problem';

export {
  PROBLEM_TYPE_BASE,
  PROBLEM_V1_SCHEMA,
  problem,
  validateProblem,
  PROBLEM_CODE_OPTIONS,
};

/**
 * The wire tag of the Problem document. Declared here so the shell can assert the envelope
 * without importing the provider-domain module.
 */
export const FOUNDATION_PROBLEM_WIRE_TAG = 'ottili.problem/v1' as const;

/**
 * Whether a Problem is worth retrying without operator action.
 *
 * The decision is made in `@ottili/contracts-core/problem` against the closed taxonomy; this
 * re-export exists so the shell never imports the provider-domain module for a boolean.
 */
export function isRetryableProblem(value: unknown): boolean {
  return coreIsRetryable(value);
}

/**
 * Read a Problem out of a fetch Response.
 *
 * A non-Problem body (HTML from a proxy, an empty 502) must not throw: it becomes a
 * `dependency_unavailable` Problem whose `detail` carries the status text, so the shell renders
 * "the service did not answer" rather than crashing the composition root. The `request_id`
 * is taken from the `X-Request-Id` response header when present; the caller's own trace id is
 * preserved in `trace_id` by the caller, never by this function.
 */
export async function problemFromResponse(response: Response): Promise<Problem> {
  const requestId = response.headers.get('X-Request-Id') ?? '';
  return coreProblemFromResponse(response, requestId);
}
