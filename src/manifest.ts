// @ottili/foundation-contracts — subpath "./manifest"
//
// The in-process composition vocabulary: what a product, an extension or a capability package
// hands to the Foundation runtime when it registers a navigation entry, a settings section or a
// command.
//
// These are the only Foundation contracts with no wire form, and that is why they live as types
// rather than as canonical schemas. A contribution never crosses a network boundary — it is
// code in the same bundle registering itself with code in the same bundle — so a JSON Schema
// would validate a value that never travels. What does cross the boundary is the *result*: the
// navigation the server actually returns, which is `FoundationNavigationItem` in the bootstrap
// contract and is schema-validated there.
//
// The distinction matters because it is where v1 went wrong in the other direction. The v1
// settings module carried its own `SettingsSectionContribution` *and* its own idea of what the
// backend returned, and the two drifted; here the contribution is a registration form and the
// server's answer is the authority, and no code path turns one into the other silently.

import type { FoundationNavigationItem } from '@ottili/contracts-core/foundation';

export const MODULE_ID = 'ottili.foundation.contracts/manifest' as const;

/** Who contributed something. An extension's id here is what makes its kill-switch possible. */
export type ContributionOwner =
  | { readonly kind: 'platform' }
  | { readonly kind: 'product'; readonly product_id: string }
  | { readonly kind: 'extension'; readonly extension_id: string };

export type SettingsScope = 'user' | 'company' | 'product' | 'extension';

/**
 * A settings section a product or extension registers.
 *
 * `required_permissions` is advisory in exactly the way every client-side permission list is:
 * the runtime hides a section the actor cannot use because showing one that always denies is
 * noise, and the backend refuses the underlying read or write regardless.
 */
export interface SettingsSectionContribution {
  readonly section_id: string;
  readonly owner: ContributionOwner;
  readonly scope: SettingsScope;
  readonly title_key: string;
  readonly description_key?: string;
  readonly route: string;
  readonly order: number;
  readonly keywords?: readonly string[];
  readonly required_permissions?: readonly string[];
  /**
   * A control-plane section links into Console rather than reimplementing it (chapter 29).
   * Membership, billing and credentials stay in exactly one place that way.
   */
  readonly console_deep_link?: string;
  readonly render_mode: 'form' | 'custom';
}

/** A navigation entry a product contributes, before the server has merged and filtered it. */
export interface NavigationContribution {
  readonly id: string;
  readonly owner: ContributionOwner;
  readonly label_key: string;
  readonly route: string;
  readonly icon?: string;
  readonly order: number;
  readonly required_permissions?: readonly string[];
  readonly required_entitlements?: readonly string[];
  readonly parent_id?: string;
}

/** A command a product contributes to the palette. */
export interface CommandContribution {
  readonly command_id: string;
  readonly owner: ContributionOwner;
  readonly title_key: string;
  readonly keywords?: readonly string[];
  readonly group?: string;
  /** Either a route to open or an action to run. Never both — that would be two behaviours. */
  readonly route?: string;
  readonly action_id?: string;
  readonly required_permissions?: readonly string[];
}

/** The shell shape a product asks for. The runtime honours it; the shell renders it. */
export interface ShellContribution {
  readonly layout: 'standard' | 'focused' | 'control-plane';
  readonly sidebar: 'expanded' | 'collapsed' | 'hidden';
  readonly inspector: boolean;
  readonly command_palette: boolean;
  readonly quick_create: boolean;
}

/**
 * Everything a product declares to the runtime at start-up.
 *
 * `product_id` and `manifest_revision` are here so the runtime can refuse a manifest that does
 * not match the product the server granted — a bundled manifest is client-supplied data, and a
 * client-supplied product id is exactly what chapter 27 says must never be trusted.
 */
export interface ProductRuntimeManifest {
  readonly product_id: string;
  readonly manifest_revision: string;
  readonly shell: ShellContribution;
  readonly navigation: readonly NavigationContribution[];
  readonly settings: readonly SettingsSectionContribution[];
  readonly commands: readonly CommandContribution[];
}

/** The merged navigation the runtime renders, after the server's list has been arranged. */
export interface ResolvedNavigationItem {
  readonly item: FoundationNavigationItem;
  readonly depth: number;
  readonly href: string;
  /** False when a required permission or entitlement is absent from the current snapshot. */
  readonly permitted: boolean;
}
