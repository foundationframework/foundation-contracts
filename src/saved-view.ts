/**
 * Saved views and table configuration — SoT §14.14, §18.6, §44.4.
 *
 * Ported from Foundation v1 (packages/foundation/contracts/src/saved-view.ts) -- v2 had no
 * saved-view contract module at all. See foundation-core's `./saved-view` subpath for the
 * runtime that evaluates these filters and resolves these columns.
 */

type TranslationKey = string;

/** From v1's common.ts. */
export type Density = "compact" | "comfortable" | "spacious";

export interface ColumnConfiguration {
  columnId: string;
  visible: boolean;
  width?: number;
  pinned?: "left" | "right" | null;
  order: number;
}

export type FilterOperator =
  | "eq"
  | "neq"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "contains"
  | "starts_with"
  | "in"
  | "not_in"
  | "between"
  | "is_null"
  | "is_not_null";

export interface FilterCondition {
  field: string;
  operator: FilterOperator;
  value?: unknown;
}

/** A filter tree. Leaves are conditions; nodes combine them. */
export type FilterExpression =
  | { kind: "and"; children: readonly FilterExpression[] }
  | { kind: "or"; children: readonly FilterExpression[] }
  | { kind: "not"; child: FilterExpression }
  | ({ kind: "condition" } & FilterCondition);

export interface SortExpression {
  field: string;
  direction: "asc" | "desc";
}

export interface GroupExpression {
  field: string;
  collapsed?: boolean;
}

/** SoT §44.4. */
export interface SavedView {
  viewId: string;
  productId: string;
  resourceType: string;
  scope: "user" | "team" | "role" | "company";
  name: string;
  columns: readonly ColumnConfiguration[];
  filters: FilterExpression;
  sort: readonly SortExpression[];
  grouping?: readonly GroupExpression[];
  density?: Density;
  version: number;
  /** True for the view applied when none is explicitly selected. */
  isDefault?: boolean;
  labelKey?: TranslationKey;
}

export const EMPTY_FILTER: FilterExpression = { kind: "and", children: [] };
