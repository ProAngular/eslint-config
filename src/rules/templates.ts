import type { Linter } from 'eslint';

/** Rules for external and inline Angular templates, on top of the presets. */
export const TEMPLATE_RULES: Linter.RulesRecord = {
  // Sort attributes and bindings alphabetically inside each kind of binding.
  // @see https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin-template/docs/rules/attributes-order.md
  '@angular-eslint/template/attributes-order': [
    'error',
    { alphabetical: true },
  ],
};
