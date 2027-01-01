// @ottili/foundation-contracts — subpath "./product-manifest"
//
// The canonical Product Manifest, re-exported under the subpath the v1-to-v2 package matrix
// names. Nothing is redefined here.
//
// The matrix row is `F@d9643cdb…/packages/foundation/product-contracts →
// foundation-contracts/product-manifest`, and the frozen catalogue gives the manifest to
// `platform.registry` as `contract://platform/foundation-contracts-product-manifest/v2` over the
// canonical `ottili.product/v2` schema. Foundation consumes it; the Registry owns it. A copy
// here would be a second answer to what a product manifest is, and the first thing that would
// happen is that one of the two would gain a field.

export type {
  ProductManifest,
  AppManifest,
  SurfaceManifest,
  DomainManifest,
  RouteManifest,
  ReleaseManifest,
  Compatibility,
} from '@ottili/contracts-core/manifest';

export {
  MANIFEST_SCHEMAS,
  checkManifestIntegrity,
  manifestDigest,
  validateManifest,
} from '@ottili/contracts-core/manifest';

export type { ManifestKind, IntegrityCheck } from '@ottili/contracts-core/manifest';

export const MODULE_ID = 'ottili.foundation.contracts/product-manifest' as const;
