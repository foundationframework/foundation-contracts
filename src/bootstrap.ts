// @ottili/foundation-contracts — subpath "./bootstrap"
//
// The Foundation bootstrap read model and the degraded-navigation snapshot, under Foundation
// names. Both are canonical `platform.foundation` contracts in the frozen catalogue; this
// module is the typed door onto them, and it holds no schema of its own.
//
// Chapter 25's two rules are the ones every consumer of this module has to keep:
//
//   1. "The response is validated before use." Not typed — validated. A 2xx body that does not
//      satisfy the schema is a `contract_violation`, never a cast.
//   2. "Permissions and entitlements never fail open." The snapshot in this model is a
//      rendering hint. The backend decides again, at execution time, and disagrees whenever the
//      hint is stale.

export type {
  Foundation as FoundationBootstrap,
  FoundationActionSummary,
  FoundationActorContext,
  FoundationCapabilityAvailability,
  FoundationCompanyContext,
  FoundationEffectiveCustomization,
  FoundationEntitlementSnapshot,
  FoundationManifestRevisions,
  FoundationNavigationItem,
  FoundationPermissionSnapshot,
  FoundationPreferenceSnapshot,
  FoundationPreferencesPatch,
  FoundationProductGrantContext,
  FoundationRealtimeBinding,
  FoundationReasonCode,
  FoundationServiceHealth,
  FoundationSessionContext,
  FoundationStreamEvent,
  FoundationStreamResumeDecision,
} from '@ottili/contracts-core/foundation';

export {
  FOUNDATION_BOOTSTRAP_SCHEMA,
  MANIFEST_SURFACES,
  changedManifests,
  foundationSubSchema,
  isDenyingReason,
  requiresSnapshotPurge,
  validateFoundationBootstrap,
  validateFoundationPreferences,
  validateFoundationPreferencesPatch,
  validateFoundationStreamEvent,
  validateFoundationStreamResumeDecision,
} from '@ottili/contracts-core/foundation';

export type {
  FoundationDegradedNavigation as DegradedNavigationSnapshot,
  FoundationDegradedNavigationBinding as DegradedNavigationBinding,
  FoundationDegradedNavigationDegradedNavigationEntry as DegradedNavigationEntry,
  FoundationDegradedNavigationPayload as DegradedNavigationPayload,
  FoundationDegradedNavigationSignature as DegradedNavigationSignature,
  FoundationDegradedNavigationVerificationKey as DegradedVerificationKey,
  FoundationDegradedNavigationVerificationSet as DegradedVerificationSet,
} from '@ottili/contracts-core/foundation-degraded';

export type { SnapshotRejection } from '@ottili/contracts-core/foundation-degraded';

export {
  DEGRADED_PAYLOAD_ALLOWLIST,
  DEGRADED_PAYLOAD_FORBIDDEN,
  MAX_SNAPSHOT_TTL_SECONDS,
  degradedSubSchema,
  findVerificationKey,
  keyUsableAt,
  payloadWithinAllowlist,
  snapshotTtlSeconds,
  ttlWithinCeiling,
  validateDegradedSnapshot,
  validateVerificationSet,
} from '@ottili/contracts-core/foundation-degraded';

export const MODULE_ID = 'ottili.foundation.contracts/bootstrap' as const;
