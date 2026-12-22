import { createConfig } from './src/index.ts';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  createConfig({ prefix: 'app', ignores: ['fixtures/'] }),
);
