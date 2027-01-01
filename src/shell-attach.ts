// @ottili/foundation-contracts — subpath "./shell-attach"
//
// Blueprint ch. 17 operation declaration for the shell attach surface. This is the *contract*
// for `@ottili/foundation-shell/attach`'s `attachShell`: the typed options, the idempotency
// guarantee, the disposer contract and the error envelope. The implementation lives in
// foundation-shell and is framework-independent; nothing here imports React or DOM types.
//
// Scope: shell/attach. Actor: any product composition root. Product scope: none — the helper is
// product-agnostic; it wires overlay regions, not product content. Permission check: none, the
// helper performs no authorization; it only registers DOM listeners. Entitlement check: none.
// Idempotency: attaching the same root twice returns the *same* disposer and stacks no second
// listener; disposing an already-disposed root is a no-op. Request/response schema: AttachOptions
// in, disposer function out. Error codes: none thrown synchronously — every failure is a no-op
// return so a broken product cannot take the shell down with it (ch. 36 degrades, does not crash).
// Data classification: public shell wiring metadata only; no company, user or secret data touches
// this contract. Retention: transient, lives for the session the disposer covers. Audit: none —
// this is not a domain write. Pagination/consistency: n/a, no list. English identifiers only.

import type { JsonSchema } from '@ottili/contracts-core/validate';

/** A typed root for the attach scope. A `ParentNode` is the only thing the helper needs. */
export interface AttachScope {
  readonly root: string;
}

export interface AttachOptionsSchema {
  /** Where to wire. Defaults to `document` when absent. */
  readonly root?: string;
  /** Optional caller labels; absent means use the design-system catalogue. */
  readonly labels?: Record<string, string>;
}

export interface AttachResultSchema {
  /** Idempotent disposer. Calling it after disposal is a no-op. */
  readonly dispose: () => void;
  /** The scope this wiring was registered against, for diagnostics. */
  readonly scope: AttachScope;
}

/**
 * The viewport width class the shell frame renders against (ch. 56, p9-foundation-ui-r3-08).
 *
 * Additive only: this schema is appended to the shell/attach contract vocabulary so the same
 * scope names one enum for both the attach helper and the frame it wires. It does not change
 * the attach request/response shape, so the breaking-change gate stays green.
 */
export type ShellViewportId = 'desktop' | 'tablet' | 'mobile';

/**
 * The viewport contract for the shell frame. The frame itself is renderer-owned (it is a React
 * component), but the *contract* — the enum, the data-viewport marker and the drawer/rail
 * semantics it implies — is published here so every product and the conformance run agree on
 * what "desktop rail" means without re-deriving it.
 *
 * ch. 17 operation declaration:
 *   actor: any product composition root; product scope: none (the frame is product-agnostic);
 *   permission check: none; entitlement check: none; idempotent: yes (re-rendering the same
 *   root with the same viewport yields identical markup); request/response schema: ShellViewport
 *   in, rendered frame out; error codes: none (a missing sidebar degrades to a frame without a
 *   drawer, never throws — see the problem-document path in the r3-08 probe);
 *   data classification: public shell layout metadata; retention: transient; audit: none;
 *   pagination/consistency: n/a.
 */
export const SHELL_VIEWPORT_CONTRACT = {
  id: 'ottili.foundation.shell.viewport',
  version: '1.0.0',
  scope: 'shell/viewport',
  actor: 'product-composition-root',
  productScope: 'none',
  permissionCheck: 'none',
  entitlementCheck: 'none',
  idempotent: true,
  requestSchema: {
    type: 'object',
    properties: {
      viewport: {
        type: 'string',
        enum: ['desktop', 'tablet', 'mobile'],
        default: 'desktop',
        description: 'Viewport width class; desktop renders the persistent rail, tablet and mobile render the modal overlay sheet',
      },
    },
    required: ['viewport'],
    additionalProperties: false,
  } satisfies JsonSchema,
  responseSchema: {
    type: 'object',
    properties: {
      dataViewport: { type: 'string', enum: ['desktop', 'tablet', 'mobile'] },
      drawerIsModal: { type: 'boolean' },
      drawerHidden: { type: 'boolean' },
      scrimVisible: { type: 'boolean' },
      focusTrap: { type: 'boolean' },
      ariaModal: { type: 'string', enum: ['true', 'false'] },
    },
    required: ['dataViewport', 'drawerIsModal', 'drawerHidden', 'scrimVisible', 'focusTrap', 'ariaModal'],
  } satisfies JsonSchema,
  errorCodes: [],
  dataClassification: 'public',
  audit: false,
} as const;

export type ShellViewportContract = typeof SHELL_VIEWPORT_CONTRACT;

/** Error envelope for attach failures. Never thrown — returned via the problem-document path. */
export interface AttachProblem {
  readonly type: 'about:blank';
  readonly title: string;
  readonly status: 400 | 500 | 503;
  readonly detail: string;
  readonly instance: string;
  readonly code: 'SHELL_ATTACH_INVALID_ROOT' | 'SHELL_ATTACH_DEGRADED';
}

export const SHELL_ATTACH_CONTRACT = {
  id: 'ottili.foundation.shell.attach',
  version: '1.0.0',
  scope: 'shell/attach',
  actor: 'product-composition-root',
  productScope: 'none',
  permissionCheck: 'none',
  entitlementCheck: 'none',
  idempotent: true,
  requestSchema: {
    type: 'object',
    properties: {
      root: { type: 'string', description: 'CSS selector or element id; defaults to document' },
      labels: {
        type: 'object',
        additionalProperties: { type: 'string' },
        description: 'Optional caller-supplied labels overriding the catalogue',
      },
    },
    additionalProperties: false,
  } satisfies JsonSchema,
  responseSchema: {
    type: 'object',
    properties: {
      dispose: { type: 'function' },
      scope: {
        type: 'object',
        properties: { root: { type: 'string' } },
        required: ['root'],
      },
    },
    required: ['dispose', 'scope'],
  } satisfies JsonSchema,
  errorCodes: ['SHELL_ATTACH_INVALID_ROOT', 'SHELL_ATTACH_DEGRADED'],
  dataClassification: 'public',
  audit: false,
} as const;

export type AttachContract = typeof SHELL_ATTACH_CONTRACT;
