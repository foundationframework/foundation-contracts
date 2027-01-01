/**
 * Dashboard and widget runtime contracts — SoT §22.
 *
 * Ported from Foundation v1 (packages/foundation/contracts/src/widgets.ts) -- v2 had no
 * dashboard contract module at all; @ottili/foundation-capabilities/dashboard.ts is still a
 * D0 identity-only stub (no contract-bound behavior). See foundation-dashboard/ for the grid
 * engine, scope/persistence and provider-resolution logic ported alongside these types, and
 * GAP_AUDIT.md for what remains genuinely blocked (a real dashboard backend/gateway route).
 */
import type { FeatureState } from "./renderer.js";

type TranslationKey = string;

/** From v1's common.ts. */
export interface IconReference {
  /** Registry name, e.g. "users", "invoice", "server". */
  name: string;
  /** Optional registry namespace for extension-contributed icons. */
  namespace?: string;
}

/** Minimal JSON Schema shape, enough for widget configuration validation. */
export interface JsonSchema {
  type?: string | readonly string[];
  properties?: Record<string, JsonSchema>;
  items?: JsonSchema;
  required?: readonly string[];
  enum?: readonly unknown[];
  additionalProperties?: boolean | JsonSchema;
  [key: string]: unknown;
}

/** SoT §22.3 — column/row footprint on the 12-column desktop grid. */
export interface WidgetSize {
  w: number;
  h: number;
}

export type WidgetRefreshPolicy = "manual" | "interval" | "event" | "stale-while-revalidate";

/** SoT §22.2 / Blueprint ch. 45 — the data a widget may carry, for classification + entitlements. */
export type WidgetDataClassification =
  | "public"
  | "internal"
  | "confidential"
  | "restricted";

/** SoT §22.2 / Blueprint ch. 45 — what an empty widget renders. */
export interface WidgetEmptyBehavior {
  /**
   * `empty-state` shows the shared EmptyState; `placeholder` renders the declared product
   * copy; `hide` drops the widget from the grid entirely. A manifest that hides a widget that
   * is genuinely empty lets the shell reclaim its space (ch. 44), but the default for data a
   * user expects to see is the EmptyState, so nothing is silently missing.
   */
  readonly mode: "empty-state" | "placeholder" | "hide";
  /** Product copy for the empty/placeholder state, resolved through the message catalogue. */
  readonly messageKey?: TranslationKey;
}

/** SoT §22.2 / Blueprint ch. 45 — what a failed or hung widget renders, without blocking the shell. */
export interface WidgetErrorBehavior {
  /**
   * `degraded` keeps the widget on the grid in a degraded frame (ch. 44 "degraded widgets");
   * `error-state` replaces the widget with the shared ErrorState. Both keep the failed widget
   * contained so it cannot block the shell (ch. 45 "slow or failed widgets cannot block the shell").
   */
  readonly mode: "degraded" | "error-state";
  /** Whether the widget may offer a retry after the failure. */
  readonly retry: boolean;
}

/** SoT §22.2. */
export interface OttiliWidgetDefinition<TConfig = unknown> {
  widgetId: string;
  version: string;
  productId?: string;
  owner: string;

  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: IconReference;

  supportedSizes: readonly WidgetSize[];
  defaultSize: WidgetSize;
  minimumPermissions: readonly string[];
  entitlements?: readonly string[];

  /** Blueprint ch. 45 — the renderer component id the WidgetRegistry resolves to render this widget. */
  renderer: string;
  /** Blueprint ch. 45 — the widget renderer receives only this slice's data, never broader tokens. */
  dataClassification: WidgetDataClassification;
  /** Blueprint ch. 45 — what an empty result renders. */
  emptyBehavior: WidgetEmptyBehavior;
  /** Blueprint ch. 45 — what a failed/hung widget renders, and whether it may retry. */
  errorBehavior: WidgetErrorBehavior;

  configurationSchema: JsonSchema;
  defaultConfiguration: TConfig;

  data: {
    providerId: string;
    refreshPolicy: WidgetRefreshPolicy;
    eventTopics?: readonly string[];
    staleTimeMs?: number;
  };

  navigation?: {
    deepLink?: string;
  };
}

export interface WidgetContributionSource {
  widgetId: string;
  productId?: string;
}

/** SoT §22.1. */
export type DashboardScope = "product-system" | "company" | "role" | "team" | "user";

export const DASHBOARD_BREAKPOINTS = ["desktop", "tablet", "mobile"] as const;
export type DashboardBreakpoint = (typeof DASHBOARD_BREAKPOINTS)[number];

/** SoT §22.3 — column counts per breakpoint. */
export const DASHBOARD_GRID_COLUMNS: Readonly<Record<DashboardBreakpoint, number>> = {
  desktop: 12,
  tablet: 8,
  mobile: 4,
};

export interface WidgetPlacement {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WidgetInstance<TConfig = unknown> {
  instanceId: string;
  widgetId: string;
  configuration: TConfig;
  hidden: boolean;
  /** Locked instances cannot be moved, resized or removed by the user (SoT §22.3). */
  locked: boolean;
  /** Required instances cannot be removed at all — company policy pins them. */
  required: boolean;
}

export interface DashboardLayout {
  /** Placement per breakpoint, keyed by instanceId. */
  desktop: Readonly<Record<string, WidgetPlacement>>;
  tablet: Readonly<Record<string, WidgetPlacement>>;
  mobile: Readonly<Record<string, WidgetPlacement>>;
}

/** SoT §22.4 — the persisted document. Writes use If-Match on `revision`. */
export interface DashboardDocument {
  dashboardId: string;
  productId: string;
  companyId: string;
  scope: DashboardScope;
  titleKey?: TranslationKey;
  title?: string;
  /** Optimistic-concurrency token. A stale value must produce a 412, never a silent win. */
  revision: string;
  /** Revision of the inherited (company/role) dashboard this user override was forked from. */
  baseRevision?: string;
  instances: readonly WidgetInstance[];
  layout: DashboardLayout;
  schemaVersion: number;
  updatedAt: string;
}

/** A widget after permission/entitlement resolution, ready to render. */
export interface ResolvedWidget {
  instance: WidgetInstance;
  definition: OttiliWidgetDefinition;
  placement: WidgetPlacement;
  state: FeatureState;
}

/** SoT §22.5 — what a widget data provider returns. Partial data is first-class. */
export interface WidgetData<T = unknown> {
  data: T | null;
  /** True when the provider returned usable but incomplete data (a dependency was down). */
  partial: boolean;
  /** Health of each upstream the provider consulted. */
  dependencies: Readonly<Record<string, "healthy" | "degraded" | "unavailable">>;
  fetchedAt: string;
  staleAt?: string;
}

/** SoT §22.7 — result of importing a legacy dashboard preference blob. */
export interface LegacyDashboardImportResult {
  imported: readonly string[];
  /** Legacy widget ids with no Foundation counterpart. Reported, never silently dropped. */
  unsupported: readonly string[];
  document: DashboardDocument;
}
