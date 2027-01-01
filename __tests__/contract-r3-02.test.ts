// p9-foundation-ui-r3-02: contract-first facade tests for @ottili/foundation-contracts.
//
// The facade modules (./commands, ./message-catalogue) are re-exports of the canonical
// vocabulary in @ottili/contracts-core; this package adds nothing of its own. These tests
// assert the public surface of the facade is stable and that the documented structural rules
// hold. They are additive-only — no existing contract is touched.
import { describe, it, expect } from 'vitest';
import {
  FOUNDATION_COMMANDS_WIRE_TAG,
  COMMAND_UNAVAILABLE_REASONS,
  CONSENT_LEGAL_BASIS_OPTIONS,
  COMMAND_UNAVAILABLE_REASON_OPTIONS,
  isCommandEnabled,
  isConsentEffective,
} from '@ottili/foundation-contracts/commands';
import {
  FOUNDATION_MESSAGE_CATALOGUE_WIRE_TAG,
  CATALOGUE_RESOLUTION_ORDER,
  reportMissingKeys,
} from '@ottili/foundation-contracts/message-catalogue';
import type { CommandsCommandEntry, CommandsOfficeConsentRecord } from '@ottili/foundation-contracts/commands';
import type { FoundationMessageCatalogueCatalogueEntry } from '@ottili/foundation-contracts/message-catalogue';

describe('p9-foundation-ui-r3-02 facade contract tests', () => {
  it('wire tags and option arrays are stable on the facade', () => {
    expect(FOUNDATION_COMMANDS_WIRE_TAG).toBe('ottili.foundation.commands/v2');
    expect(FOUNDATION_MESSAGE_CATALOGUE_WIRE_TAG).toBe('ottili.foundation.message-catalogue/v1');
    expect(CATALOGUE_RESOLUTION_ORDER).toEqual(['requested', 'supported', 'pseudo', 'en']);
    expect(COMMAND_UNAVAILABLE_REASONS).toBe(COMMAND_UNAVAILABLE_REASON_OPTIONS);
    expect(CONSENT_LEGAL_BASIS_OPTIONS).toEqual([
      'contract', 'legitimate_interest', 'consent', 'legal_obligation', 'public_task',
    ]);
  });

  it('isCommandEnabled: visibility is not invocability', () => {
    const enabled: CommandsCommandEntry = {
      command_id: 'ld3.article.publish', label_key: 'commands.ld3.article.publish',
      category: 'editorial', keywords: [], available: true, requires_step_up: false,
    };
    const disabled: CommandsCommandEntry = {
      command_id: 'ld3.sources.delete', label_key: 'commands.ld3.sources.delete',
      category: 'editorial', keywords: [], available: false, requires_step_up: false,
      unavailable_reason: 'permission_missing',
    };
    expect(isCommandEnabled(enabled)).toBe(true);
    expect(isCommandEnabled(disabled)).toBe(false);
  });

  it('isConsentEffective: only the most recent grant per scope counts', () => {
    const now = new Date('2026-10-12T09:00:00Z');
    const latest = new Map([['office.export', 'c2']]);
    const effective: CommandsOfficeConsentRecord = {
      consent_id: 'c2', actor_id: 'usr_alice', company_id: 'co_acme',
      product_id: 'one.ld3', scope: 'office.export', legal_basis: 'consent',
      granted: true, granted_at: '2026-10-12T08:00:00Z', supersedes: 'c1', revision: '9GK7Q2M4P0',
    };
    const superseded: CommandsOfficeConsentRecord = { ...effective, consent_id: 'c1', supersedes: null };
    expect(isConsentEffective(effective, now, latest)).toBe(true);
    expect(isConsentEffective(superseded, now, latest)).toBe(false);
  });

  it('reportMissingKeys: empty report is a pass, not an absence', () => {
    const catalogue: readonly FoundationMessageCatalogueCatalogueEntry[] = [
      {
        key: 'commands.ld3.article.publish',
        messages: { en: 'Publish article', de: 'Artikel ver\u00f6ffentlichen' },
        owner: 'one.ld3', updated_at: '2026-10-12T09:00:00Z',
      },
      {
        key: 'commands.ld3.sources.delete',
        messages: { en: 'Delete source' },
        owner: 'one.ld3', updated_at: '2026-10-12T09:00:00Z',
      },
    ];
    expect(reportMissingKeys(catalogue, 'de')).toEqual(['commands.ld3.sources.delete']);
    expect(reportMissingKeys(catalogue, 'en')).toEqual([]);
    expect(reportMissingKeys(catalogue, 'fr')).toEqual([
      'commands.ld3.article.publish', 'commands.ld3.sources.delete',
    ]);
  });
});
