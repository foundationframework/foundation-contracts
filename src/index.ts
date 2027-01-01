// @ottili/foundation-contracts — subpath "."
//
// Blueprint chapter 14: this package owns "Foundation-only Bootstrap, shell, manifest, renderer
// and contribution schemas; it does not duplicate provider-domain contracts".
//
// The second half of that sentence is the reason this package holds no schema source of its own.
// The canonical schemas live in exactly one directory, `packages/contracts-core/src/contracts`,
// and one generator turns them into TypeScript and Python. Foundation's own contracts —
// `ottili.foundation.bootstrap/v2` and `ottili.foundation.degraded-navigation/v1` — are two of
// them, owned by `platform.foundation` in the frozen catalogue. This package is the Foundation
// facade over that vocabulary: it re-exports what Foundation consumers need under Foundation
// names, and it adds the contribution and renderer types that genuinely have no wire form.
//
// The alternative — a second schema directory here — would have produced a second validator, a
// second digest per contract and a second answer to "what is a NavigationItem", which is the
// duplicate authority the standing rules forbid. ADR-0013 records the decision and the edge.

export const FOUNDATION_PACKAGE_ID = '@ottili/foundation-contracts' as const;
export const FOUNDATION_PACKAGE_VERSION = '3.0.0-alpha.1' as const;
export const FOUNDATION_RUNTIME_SUPPORT = ['B', 'N', 'S', 'T'] as const;

export {
  FOUNDATION_BOOTSTRAP_WIRE_TAG,
  FOUNDATION_STREAM_EVENT_WIRE_TAG,
} from '@ottili/contracts-core/foundation';
export { DEGRADED_NAVIGATION_WIRE_TAG } from '@ottili/contracts-core/foundation-degraded';

/**
 * The scalar vocabulary, re-exported once.
 *
 * Cursor, SemVer, revision, canonical id and the request context each have exactly one owner in
 * `@ottili/contracts-core`. Chapter 14's package cut and workstream D1's acceptance test both
 * require that no Foundation package define a parallel one, and the surest way to keep that
 * true is to give every Foundation package a single place to import them from. `tooling/
 * foundation/foundation-gate.mjs` fails the build if a Foundation package declares its own.
 */
export type {
  RequestContext,
  RequestContextCursorPayload,
  RequestContextPageRequest,
} from '@ottili/contracts-core/request-context';
export { encodeCursor, decodeCursor, isRevision } from '@ottili/contracts-core/request-context';
export type { Problem } from '@ottili/contracts-core/problem';
export { problem, contractViolation, validateProblem } from '@ottili/contracts-core/problem';
export type { Envelope, EnvelopeMeta } from '@ottili/contracts-core/envelope';
export type {
  Identity,
  IdentityActorChain,
  IdentityActorRef,
  IdentityActorType,
  IdentityCompanyContext,
  IdentityProductScope,
} from '@ottili/contracts-core/identity';

/** The reason vocabulary every Foundation surface switches on. */
export type { FoundationReasonCode } from '@ottili/contracts-core/foundation';
export { isDenyingReason, requiresSnapshotPurge } from '@ottili/contracts-core/foundation';

/** GAP-24 command surface and office consent, under Foundation names. */
export {
  FOUNDATION_COMMANDS_WIRE_TAG,
  COMMAND_PALETTE_SCHEMA,
  COMMAND_ENTRY_SCHEMA,
  OFFICE_CONSENT_SCHEMA,
  COMMAND_RECORD_SCHEMA,
  COMMAND_UNAVAILABLE_REASONS,
  CONSENT_LEGAL_BASIS,
  validateCommandRecord,
  isCommandEnabled,
  isConsentEffective,
} from '@ottili/contracts-core/commands';
export type {
  Commands,
  CommandsCommandEntry,
  CommandsCommandPalette,
  CommandsCommandRecord,
  CommandsOfficeConsentRecord,
} from '@ottili/contracts-core/commands';

/** PROPOSED-GAP-34 message catalogue, under Foundation names. */
export {
  FOUNDATION_MESSAGE_CATALOGUE_WIRE_TAG,
  validateMessageCatalogue,
  MESSAGE_LOCALE_RESOLUTION,
  hasLocale,
  missingKeys,
} from '@ottili/contracts-core/message-catalogue';
export type {
  FoundationMessageCatalogue,
  FoundationMessageCatalogueCatalogueEntry,
  MessageLocaleResolution,
} from '@ottili/contracts-core/message-catalogue';

/** GAP-24 shell attach surface, under Foundation names (r3-03). */
export {
  SHELL_ATTACH_CONTRACT,
  SHELL_VIEWPORT_CONTRACT,
} from './shell-attach.js';
export type {
  AttachContract,
  AttachOptionsSchema,
  AttachResultSchema,
  AttachScope,
  AttachProblem,
  ShellViewportContract,
  ShellViewportId,
} from './shell-attach.js';

/** GAP-24 shell-attach conformance record, under Foundation names (r3-03). */
export {
  SHELL_ATTACH_CONFORMANCE_V1_SCHEMA,
} from '@ottili/contracts-core/shell-attach-conformance';
export type { ShellAttachConformance } from '@ottili/contracts-core/shell-attach-conformance';


