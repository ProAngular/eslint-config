import { defineConfig } from 'eslint/config';

import { createConfig } from './src/index.ts';

export default defineConfig(
  createConfig({ prefix: 'app', ignores: ['fixtures/'] }),
);
