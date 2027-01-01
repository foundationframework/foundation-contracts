import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

/**
 * The facade tests in `__tests__/` import subpaths such as
 * `@ottili/foundation-contracts/commands`, which resolve through this package's `exports` map
 * to `dist/`. The tests are a faithful check of the *shipped* facade, so they run against the
 * built output rather than the source -- unlike foundation-core, this package has no
 * relative-source test imports that need a resolver plugin.
 */
export default defineConfig({
  resolve: {
    alias: {
      '@ottili/foundation-contracts': fileURLToPath(new URL('./src', import.meta.url)),
      '@ottili/contracts-core': fileURLToPath(new URL('../contracts-core/src', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    globals: true,
    include: ['__tests__/**/*.test.ts'],
  },
});
