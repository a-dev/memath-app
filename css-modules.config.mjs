import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vite';
import { patchCssModules } from 'vite-css-modules';

export default defineConfig({
  resolve: {
    alias: {
      '#styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
    },
  },
  css: {
    devSourcemap: true,
    modules: { localsConvention: 'camelCaseOnly' },
  },
  plugins: [patchCssModules({ generateSourceTypes: true, declarationMap: true })],
});
