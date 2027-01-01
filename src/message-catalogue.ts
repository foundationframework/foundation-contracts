// @ottili/foundation-contracts — subpath "./message-catalogue"
//
// PROPOSED-GAP-34 message catalogue, under Foundation names. The translations surface v2 never
// shipped; this module is the Foundation facade over `@ottili/contracts-core/message-catalogue`.
//
// Two rules are structural, and they are the reason this is a re-export rather than a
// definition:
//
//   1. A catalogue entry is a key plus a map of locale to ICU message; it never carries a
//      rendered string, because a rendered string is product copy and Foundation carries none.
//      The catalogue is the authority on what exists; the shell reports what is missing rather
//      than failing closed on first render.
//
//   2. Resolution order is declared in the contract: `requested → supported → pseudo → en`.
//      Anything else is not a fallback, it is a different locale, and rendering `fr` when only
//      `de` and `en` ship is the shell inventing a translation rather than surfacing a gap.
//
// Chapter 17 operation declaration for the shell/catalogue scope:
//   actor: any product composition root; product scope: none (the catalogue is product-agnostic);
//   permission check: none here — the backend re-checks; entitlement check: none; idempotency:
//   yes, keyed by revision; request/response schema: FoundationMessageCatalogue in,
//   FoundationMessageCatalogueMissingReport out; error codes: FOUNDATION_VALIDATION_FAILED on a
//   malformed locale query; data classification: public translation metadata; retention:
//   transient; audit: none — this is a read; pagination/consistency: n/a, single revisioned
//   record; English identifiers only.

import {
  FOUNDATION_MESSAGE_CATALOGUE_WIRE_TAG,
  validateMessageCatalogue,
  MESSAGE_LOCALE_RESOLUTION,
  hasLocale,
  missingKeys,
} from '@ottili/contracts-core/message-catalogue';
import type {
  FoundationMessageCatalogue,
  FoundationMessageCatalogueCatalogueEntry,
  MessageLocaleResolution,
} from '@ottili/contracts-core/message-catalogue';

export type {
  FoundationMessageCatalogue,
  FoundationMessageCatalogueCatalogueEntry,
  MessageLocaleResolution,
} from '@ottili/contracts-core/message-catalogue';

export type MessageKey = string;
export type IcuMessage = string;
export type Locale = string;

export {
  FOUNDATION_MESSAGE_CATALOGUE_WIRE_TAG,
  validateMessageCatalogue,
  MESSAGE_LOCALE_RESOLUTION,
  hasLocale,
  missingKeys,
};

/**
 * The resolution order the shell must apply. `requested` is what the operator asked for;
 * `supported` is the nearest locale the catalogue actually ships; `pseudo` is a pseudo-locale
 * used for layout testing; `en` is the invariant fallback. Anything outside this chain is a
 * different locale, not a fallback.
 */
export const CATALOGUE_RESOLUTION_ORDER = MESSAGE_LOCALE_RESOLUTION;

/**
 * Report the keys missing for a locale. Returns an empty array when every key is present —
 * an empty report is a *pass*, not an absence.
 */
export function reportMissingKeys(
  catalogue: readonly FoundationMessageCatalogueCatalogueEntry[],
  locale: string,
): readonly string[] {
  return missingKeys(catalogue, locale);
}
