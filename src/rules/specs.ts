import type { Linter } from 'eslint';

/** Rules only spec files need. They add to the standard rules, never relax them. */
export const SPEC_RULES: Linter.RulesRecord = {
  // Write every test with `it`, never `test`.
  // @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/consistent-test-it.md
  'vitest/consistent-test-it': ['error', { fn: 'it', withinDescribe: 'it' }],
  // Forbid skipped tests (a warning in the preset).
  // @see https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-disabled-tests.md
  'vitest/no-disabled-tests': 'error',
};
