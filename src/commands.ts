// @ottili/foundation-contracts — subpath "./commands"
//
// GAP-24 command surface, under Foundation names. The palette, the execution binding and the
// office-consent record are the second half of the command surface the v2 gap list named and
// never shipped. This module is the Foundation facade over `@ottili/contracts-core/commands`:
// it re-exports the vocabulary Foundation consumers need and adds nothing of its own.
//
// Three rules are structural, and they are the reason this is a re-export rather than a
// definition:
//
//   1. A command is a *reference* into the owning Action catalogue, never a copy of it. The
//      input schema, side effects, approval policy and idempotency key stay with the catalogue;
//      Foundation publishes only what the shell needs to render and route. Duplicating the
//      input schema here would make Foundation a second action authority, which chapter 12
//      forbids.
//
//   2. Discovery and execution are separate operations. Discovery must succeed on a degraded
//      link while execution must not: a palette entry whose executor is unreachable degrades to
//      a disabled row, never a crash. The schema models this by separating the *entry* (what the
//      shell renders) from the *execution binding* (what the catalogue owns).
//
//   3. Office consent is a record, not a flag. It names the actor, the company, the product, the
//      consent scope, the legal basis and the revision it supersedes, so a withdrawal is a
//      versioned event rather than a silent unset.
//
// Chapter 17 operation declaration for the shell/commands scope:
//   actor: any product composition root; product scope: none (the palette is product-agnostic);
//   permission check: none here — the backend re-checks at execution time; entitlement check:
//   none here — the entry carries `unavailable_reason` instead; idempotency: palette reads are
//   keyed by revision, execution is keyed by `X-Idempotency-Key`; request/response schema:
//   CommandsCommandRecord in, Commands out; error codes: FOUNDATION_COMMAND_UNKNOWN,
//   FOUNDATION_COMMAND_INVALID_ARGUMENTS, FOUNDATION_EXECUTION_NOT_FOUND (all in
//   `@ottili/foundation-contracts/errors`); data classification: public shell wiring metadata;
//   retention: transient; audit: yes for execution and consent grant/withdraw, no for reads;
//   pagination/consistency: palette is a single revisioned record, consents are most-recent-per-
//   scope. English identifiers only.

import {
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

export type CommandUnavailableReason = (typeof COMMAND_UNAVAILABLE_REASONS)[number];
export type ConsentLegalBasis = (typeof CONSENT_LEGAL_BASIS)[number];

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
};

/**
 * The legal bases a consent record may declare. Closed set, declared here so the shell can
 * render a grant form without consulting the catalogue: the enum is the contract, and anything
 * outside it is a `contract_violation` at validation time.
 */
export const CONSENT_LEGAL_BASIS_OPTIONS = CONSENT_LEGAL_BASIS;

/**
 * The reasons a palette entry may be unavailable. The shell switches on these to choose a
 * safe, non-leaking message — it never renders the raw permission or entitlement name (see
 * `@ottili/foundation-core/blocked-state-safety`).
 */
export const COMMAND_UNAVAILABLE_REASON_OPTIONS = COMMAND_UNAVAILABLE_REASONS;
