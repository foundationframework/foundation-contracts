// @ottili/foundation-contracts — subpath "./design"
//
// The design contract, under Foundation names. Three canonical `platform.foundation` contracts
// live behind this door: the design surface (tokens, themes, components, patterns), tenant
// customization (draft, preview, publication, rollback) and conformance evidence (accessibility,
// visual, bundle and renderer measurements).
//
// As with `./bootstrap`, this module holds no schema. ADR-0013 is the reason: one canonical
// directory, one generator, one digest per contract. A second copy of the token vocabulary here
// would be a second answer to "what is a colour role", which is the duplicate authority the
// standing rules forbid — and the token graph is exactly the kind of thing two copies of would
// diverge on quietly, because both would still render.

export type {
  FoundationSurface as FoundationDesignSurface,
  FoundationSurfaceColorRole,
  FoundationSurfaceComponentDescriptor,
  FoundationSurfaceDatavizSeries,
  FoundationSurfaceDimensionRole,
  FoundationSurfaceElevationRole,
  FoundationSurfaceFocusRole,
  FoundationSurfaceKeyBinding,
  FoundationSurfaceLayerRole,
  FoundationSurfaceMotionRole,
  FoundationSurfacePaletteRamp,
  FoundationSurfacePatternDescriptor,
  FoundationSurfaceStatusRole,
  FoundationSurfaceSurfaceCatalogue,
  FoundationSurfaceThemeDescriptor,
  FoundationSurfaceTokenSet,
  FoundationSurfaceTypeRole,
} from '@ottili/contracts-core/foundation-surface';

export {
  COMPONENT_DESCRIPTOR_SCHEMA,
  FOUNDATION_SURFACE_WIRE_TAG,
  INSTANT_MOTION_MS,
  PALETTE_RAMP_SCHEMA,
  PATTERN_DESCRIPTOR_SCHEMA,
  SURFACE_CATALOGUE_SCHEMA,
  THEME_DESCRIPTOR_SCHEMA,
  TOKEN_SET_SCHEMA,
  contrastFindings,
  contrastRatio,
  datavizFindings,
  layerFindings,
  motionFindings,
  parseRampRef,
  parseSrgb,
  relativeLuminance,
  resolveRampStep,
  tokenFindings,
  validateSurfaceCatalogue,
} from '@ottili/contracts-core/foundation-surface';
export type {
  RampReference,
  TokenFinding,
  TokenFindingCode,
} from '@ottili/contracts-core/foundation-surface';

export type {
  FoundationCustomization as FoundationCustomizationDocument,
  FoundationCustomizationCustomizationDraft,
  FoundationCustomizationCustomizationRecord,
  FoundationCustomizationLayoutOverride,
  FoundationCustomizationPreviewRecord,
  FoundationCustomizationPublication,
  FoundationCustomizationRollback,
  FoundationCustomizationSeedOverride,
  FoundationCustomizationValidationFinding,
  FoundationCustomizationValidationVerdict,
} from '@ottili/contracts-core/foundation-customization';

export {
  ALLOWED_URL_SCHEMES,
  CUSTOMIZATION_DRAFT_SCHEMA,
  FOUNDATION_CUSTOMIZATION_WIRE_TAG,
  PASSING_VERDICT_SCHEMA,
  PREVIEW_MAX_SECONDS,
  PREVIEW_RECORD_SCHEMA,
  PUBLICATION_SCHEMA,
  ROLLBACK_SCHEMA,
  VALIDATION_VERDICT_SCHEMA,
  admitsPublication,
  draftFindings,
  previewRejection,
  validateCustomizationRecord,
} from '@ottili/contracts-core/foundation-customization';
export type {
  DraftContext,
  PreviewRejection,
} from '@ottili/contracts-core/foundation-customization';

export type {
  FoundationConformance as FoundationConformanceDocument,
  FoundationConformanceAccessibilityResult,
  FoundationConformanceAxeViolation,
  FoundationConformanceBrowserEnvironment,
  FoundationConformanceBundleMeasurement,
  FoundationConformanceConformanceRun,
  FoundationConformanceKeyboardTrace,
  FoundationConformanceLatencyDistribution,
  FoundationConformanceMeasurementState,
  FoundationConformanceRenderBudget,
  FoundationConformanceRendererSpike,
  FoundationConformanceTuiEnvironment,
  FoundationConformanceTuiMeasurement,
  FoundationConformanceVisualBaseline,
  FoundationConformanceVisualComparison,
} from '@ottili/contracts-core/foundation-conformance';

export {
  ACCESSIBILITY_RESULT_SCHEMA,
  BUNDLE_MEASUREMENT_SCHEMA,
  FOUNDATION_CONFORMANCE_WIRE_TAG,
  KEYBOARD_TRACE_SCHEMA,
  RENDERER_SPIKE_SCHEMA,
  RENDER_BUDGET_SCHEMA,
  TUI_MEASUREMENT_SCHEMA,
  VISUAL_BASELINE_SCHEMA,
  VISUAL_COMPARISON_SCHEMA,
  accessibilityRejection,
  bundleVerdict,
  comparableEnvironments,
  latencyDistribution,
  percentile,
  validateConformanceRun,
  virtualisationVerdict,
  visualVerdict,
} from '@ottili/contracts-core/foundation-conformance';
export type { AccessibilityRejection } from '@ottili/contracts-core/foundation-conformance';

export const MODULE_ID = 'ottili.foundation.contracts/design' as const;
