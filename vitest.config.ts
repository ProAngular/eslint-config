import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      // The barrel has no logic, and testing.ts only exists for the specs.
      exclude: ['src/index.ts', 'src/testing.ts', 'src/**/*.spec.ts'],
      include: ['src/**/*.ts'],
      thresholds: { 100: true },
    },
    environment: 'node',
    include: ['src/**/*.spec.ts'],
  },
});
