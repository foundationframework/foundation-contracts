// @ottili/foundation-contracts — subpath "./renderer"
//
// Renderer-neutral semantics. Chapter 15: "renderer-neutral TUI semantics live in contracts/core
// and `foundation-tui` implements the generic terminal adapter". These are the states and
// intents a web component and a terminal component must agree on, expressed in a form neither
// of them owns.
//
// Chapter 36 is the list this file makes total. Foundation has first-class states for loading,
// empty, partial, stale, offline, permission denied, entitlement locked, approval pending, rate
// limited, maintenance, dependency degraded, contract mismatch and unexpected failure — and the
// point of enumerating them is that "never replace all errors with a blank screen or a generic
// toast" is only enforceable if there is something specific to render instead.

import type { FoundationReasonCode } from '@ottili/contracts-core/foundation';
import { COMPONENT_DESCRIPTOR_SCHEMA } from '@ottili/contracts-core/foundation-surface';
import type { FoundationSurfaceComponentDescriptor } from '@ottili/contracts-core/foundation-surface';

export const MODULE_ID = 'ottili.foundation.contracts/renderer' as const;

export type Density = 'compact' | 'comfortable' | 'spacious';
export type ThemeMode = 'light' | 'dark' | 'system';

/** Semantic intent, shared by every renderer. Not a colour: a colour is a token's job. */
export type Intent = 'neutral' | 'informative' | 'success' | 'warning' | 'danger';

/**
 * Chapter 36's state catalogue, closed.
 *
 * `stale` and `offline` are distinct from `degraded` because the customer's options differ: a
 * stale value can be refreshed, an offline client cannot refresh anything, and a degraded
 * dependency may still serve reads. Collapsing them produces a retry button that cannot work.
 */
export type FeatureState =
  | { readonly state: 'ready' }
  | { readonly state: 'loading' }
  | { readonly state: 'empty'; readonly reason_key?: string }
  | { readonly state: 'partial'; readonly missing: readonly string[] }
  | { readonly state: 'stale'; readonly as_of: string }
  | { readonly state: 'offline' }
  | { readonly state: 'permission_denied'; readonly reason_key: string }
  | { readonly state: 'entitlement_locked'; readonly capability_id: string }
  | { readonly state: 'approval_pending'; readonly approval_id: string }
  | { readonly state: 'rate_limited'; readonly retry_after_seconds: number }
  | { readonly state: 'maintenance'; readonly until?: string }
  | { readonly state: 'degraded'; readonly service_id: string; readonly retryable: boolean }
  | { readonly state: 'contract_mismatch'; readonly reason: FoundationReasonCode }
  | {
      readonly state: 'conflict';
      readonly expected_revision: string;
      readonly actual_revision: string;
    }
  | { readonly state: 'read_only'; readonly reason_key: string }
  | { readonly state: 'failed'; readonly request_id: string; readonly retryable: boolean };

/**
 * The state names, taken from the design contract rather than repeated here.
 *
 * `foundation-surface/v2` declares which states a component descriptor may claim. That enum is
 * the authority: deriving the name union from it means a state added to the catalogue is a
 * compile error in every renderer that has not handled it, instead of a value the catalogue
 * knows and the renderer silently falls through on.
 */
export type FeatureStateName = FoundationSurfaceComponentDescriptor['states'][number];

/** The same list at runtime, read off the schema so there is nothing to keep in step. */
export const FEATURE_STATE_NAMES: readonly FeatureStateName[] = Object.freeze(
  ((
    (COMPONENT_DESCRIPTOR_SCHEMA as { properties?: Record<string, unknown> }).properties?.[
      'states'
    ] as { items?: { enum?: readonly string[] } } | undefined
  )?.items?.enum ?? []) as readonly FeatureStateName[],
);

/**
 * Exhaustiveness, checked by the compiler.
 *
 * If a state is added to the schema and not to the union above, this assignment fails to
 * typecheck. That is the whole point of deriving the name union: the drift becomes a build
 * error rather than a rendering surprise.
 */
const _statesAreTotal: Record<FeatureStateName, true> = {
  ready: true,
  loading: true,
  empty: true,
  partial: true,
  stale: true,
  offline: true,
  permission_denied: true,
  entitlement_locked: true,
  approval_pending: true,
  rate_limited: true,
  maintenance: true,
  degraded: true,
  contract_mismatch: true,
  conflict: true,
  read_only: true,
  failed: true,
};
void _statesAreTotal;

/** Whether a mutation may be offered at all in this state. */
export function allowsMutation(state: FeatureState): boolean {
  return state.state === 'ready' || state.state === 'stale' || state.state === 'partial';
}

/**
 * Whether a retry can plausibly succeed.
 *
 * A permission denial and an entitlement lock are answers, not failures, and offering to retry
 * them teaches people that the product is unreliable rather than that they lack access.
 */
export function allowsRetry(state: FeatureState): boolean {
  switch (state.state) {
    case 'failed':
      return state.retryable;
    case 'degraded':
      return state.retryable;
    case 'offline':
    case 'stale':
    case 'rate_limited':
    case 'maintenance':
      return true;
    default:
      return false;
  }
}

/** How a state should read. Used by both renderers so severity never drifts between them. */
export function intentOf(state: FeatureState): Intent {
  switch (state.state) {
    case 'ready':
      return 'success';
    case 'permission_denied':
    case 'entitlement_locked':
    case 'contract_mismatch':
    case 'conflict':
    case 'failed':
      return 'danger';
    case 'stale':
    case 'offline':
    case 'degraded':
    case 'rate_limited':
    case 'maintenance':
    case 'read_only':
    case 'partial':
      return 'warning';
    default:
      return 'neutral';
  }
}
