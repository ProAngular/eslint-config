import type { Linter } from 'eslint';

import { RESTRICTED_SYNTAX } from './restricted-syntax.ts';

/** Turns a kebab-case selector prefix into the camelCase directives use. */
function toCamelCase(prefix: string): string {
  return prefix.replace(
    /-([a-z0-9])/g,
    (_match: string, next: string): string => next.toUpperCase(),
  );
}

/**
 * Builds the rules every TypeScript file gets on top of the presets. Specs get
 * the same ones.
 */
export function createTypeScriptRules(prefix: string): Linter.RulesRecord {
  return {
    // Component selectors are kebab-case elements with the project's prefix.
    // @see https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/component-selector.md
    '@angular-eslint/component-selector': [
      'error',
      { type: 'element', prefix, style: 'kebab-case' },
    ],
    // Directive selectors are camelCase attributes with the same prefix.
    // @see https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/directive-selector.md
    '@angular-eslint/directive-selector': [
      'error',
      { type: 'attribute', prefix: toCamelCase(prefix), style: 'camelCase' },
    ],
    // Forbid ViewEncapsulation.None, which leaks a component's styles.
    // @see https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-component-view-encapsulation.md
    '@angular-eslint/use-component-view-encapsulation': 'error',
    // Implement the interface of every lifecycle hook (a warning in the preset).
    // @see https://github.com/angular-eslint/angular-eslint/blob/main/packages/eslint-plugin/docs/rules/use-lifecycle-interface.md
    '@angular-eslint/use-lifecycle-interface': 'error',

    // Write T[] for simple types and Array<{ ... }> for complex ones.
    // @see https://typescript-eslint.io/rules/array-type
    '@typescript-eslint/array-type': ['error', { default: 'array-simple' }],
    // Off, because its fix removes the variable type the explicit typing rule requires.
    // @see https://typescript-eslint.io/rules/consistent-generic-constructors
    '@typescript-eslint/consistent-generic-constructors': 'off',
    // Assert types with `as`, and never assert an object literal.
    // @see https://typescript-eslint.io/rules/consistent-type-assertions
    '@typescript-eslint/consistent-type-assertions': [
      'error',
      { assertionStyle: 'as', objectLiteralTypeAssertions: 'never' },
    ],
    // Declare object types with `interface`.
    // @see https://typescript-eslint.io/rules/consistent-type-definitions
    '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
    // Write the return type on every function, method and arrow function.
    // @see https://typescript-eslint.io/rules/explicit-function-return-type
    '@typescript-eslint/explicit-function-return-type': [
      'error',
      {
        allowDirectConstAssertionInArrowFunctions: false,
        allowHigherOrderFunctions: false,
        allowTypedFunctionExpressions: false,
      },
    ],
    // Write public, protected or private on every class member.
    // @see https://typescript-eslint.io/rules/explicit-member-accessibility
    '@typescript-eslint/explicit-member-accessibility': [
      'error',
      { accessibility: 'explicit' },
    ],
    // Type everything a module exports, arguments included.
    // @see https://typescript-eslint.io/rules/explicit-module-boundary-types
    '@typescript-eslint/explicit-module-boundary-types': [
      'error',
      {
        allowDirectConstAssertionInArrowFunctions: false,
        allowHigherOrderFunctions: false,
        allowTypedFunctionExpressions: false,
      },
    ],
    // Name functions in camelCase and enum members in UPPER_CASE, with no I prefix on interfaces.
    // @see https://typescript-eslint.io/rules/naming-convention
    '@typescript-eslint/naming-convention': [
      'error',
      { selector: 'enumMember', format: ['UPPER_CASE'] },
      { selector: 'function', format: ['camelCase'] },
      {
        selector: 'interface',
        format: ['PascalCase'],
        custom: { regex: '^I[A-Z]', match: false },
      },
    ],
    // Off, because it conflicts with the explicit typing rule.
    // @see https://typescript-eslint.io/rules/no-inferrable-types
    '@typescript-eslint/no-inferrable-types': 'off',
    // Forbid the non-null assertion, which hides a possible null.
    // @see https://typescript-eslint.io/rules/no-non-null-assertion
    '@typescript-eslint/no-non-null-assertion': 'error',
    // Forbid assertions that narrow a type without checking it.
    // @see https://typescript-eslint.io/rules/no-unsafe-type-assertion
    '@typescript-eslint/no-unsafe-type-assertion': 'error',
    // Report anything unused unless its name starts with an underscore.
    // @see https://typescript-eslint.io/rules/no-unused-vars
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
        destructuredArrayIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      },
    ],
    // Off, because its fix writes the non-null assertion forbidden above.
    // @see https://typescript-eslint.io/rules/non-nullable-type-assertion-style
    '@typescript-eslint/non-nullable-type-assertion-style': 'off',
    // Handle every member in a switch over an enum or a union.
    // @see https://typescript-eslint.io/rules/switch-exhaustiveness-check
    '@typescript-eslint/switch-exhaustiveness-check': 'error',

    // Compare with === and !==.
    // @see https://eslint.org/docs/latest/rules/eqeqeq
    eqeqeq: 'error',
    // Write named standalone functions as declarations, not arrow function constants.
    // @see https://eslint.org/docs/latest/rules/func-style
    'func-style': ['error', 'declaration'],
    // Filter inherited keys inside every for...in loop.
    // @see https://eslint.org/docs/latest/rules/guard-for-in
    'guard-for-in': 'error',
    // Forbid bitwise operators, which are usually a mistyped logical operator.
    // @see https://eslint.org/docs/latest/rules/no-bitwise
    'no-bitwise': 'error',
    // Forbid arguments.caller and arguments.callee.
    // @see https://eslint.org/docs/latest/rules/no-caller
    'no-caller': 'error',
    // Allow only console.warn and console.error.
    // @see https://eslint.org/docs/latest/rules/no-console
    'no-console': ['error', { allow: ['warn', 'error'] }],
    // Forbid eval().
    // @see https://eslint.org/docs/latest/rules/no-eval
    'no-eval': 'error',
    // Forbid new String(), new Number() and new Boolean().
    // @see https://eslint.org/docs/latest/rules/no-new-wrappers
    'no-new-wrappers': 'error',
    // Forbid the syntax listed in restricted-syntax.ts, the only place selectors live.
    // @see https://eslint.org/docs/latest/rules/no-restricted-syntax
    'no-restricted-syntax': ['error', ...RESTRICTED_SYNTAX],
    // Throw Error objects, not literals.
    // @see https://eslint.org/docs/latest/rules/no-throw-literal
    'no-throw-literal': 'error',
    // Off, because Prettier can break a long call chain before a [ and trigger it.
    // @see https://eslint.org/docs/latest/rules/no-unexpected-multiline
    'no-unexpected-multiline': 'off',
    // Use let and const, never var.
    // @see https://eslint.org/docs/latest/rules/no-var
    'no-var': 'error',
    // Use the shorthand for object methods and properties.
    // @see https://eslint.org/docs/latest/rules/object-shorthand
    'object-shorthand': 'error',
    // Declare each variable in its own statement.
    // @see https://eslint.org/docs/latest/rules/one-var
    'one-var': ['error', 'never'],
    // Use const for a variable that is never reassigned.
    // @see https://eslint.org/docs/latest/rules/prefer-const
    'prefer-const': 'error',
    // Pass the radix to parseInt().
    // @see https://eslint.org/docs/latest/rules/radix
    radix: 'error',
    // Put a space after the marker that opens a comment.
    // @see https://eslint.org/docs/latest/rules/spaced-comment
    'spaced-comment': ['error', 'always', { block: { balanced: true } }],

    // Keep @param names in step with the real parameters.
    // @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-param-names.md
    'jsdoc/check-param-names': 'error',
    // Forbid unknown tags and tags TypeScript already covers.
    // @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-tag-names.md
    'jsdoc/check-tag-names': ['error', { typed: true }],
    // Forbid JSDoc that only restates the name it documents.
    // @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/informative-docs.md
    'jsdoc/informative-docs': 'error',
    // Leave types to TypeScript instead of repeating them in JSDoc.
    // @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-types.md
    'jsdoc/no-types': 'error',
    // Forbid JSDoc blocks with no description.
    // @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-description.md
    'jsdoc/require-description': ['error', { contexts: ['any'] }],
    // Document exported declarations and Angular inputs, outputs and models.
    // @see https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-jsdoc.md
    'jsdoc/require-jsdoc': [
      'error',
      {
        contexts: [
          ':matches(ExportNamedDeclaration, ExportDefaultDeclaration) > :matches(ClassDeclaration, FunctionDeclaration, TSDeclareFunction, TSEnumDeclaration, TSInterfaceDeclaration, TSTypeAliasDeclaration, VariableDeclaration)',
          'PropertyDefinition[value.callee.name=/^(input|model|output|outputFromObservable)$/]',
          "PropertyDefinition[value.callee.object.name=/^(input|model)$/][value.callee.property.name='required']",
        ],
        enableFixer: false,
        require: { FunctionDeclaration: false },
      },
    ],

    // Order class members by group, then alphabetically, but after any field they read.
    // @see https://perfectionist.dev/rules/sort-classes
    'perfectionist/sort-classes': [
      'error',
      {
        groups: [
          'constructor',
          'index-signature',
          [
            'static-property',
            'static-accessor-property',
            'static-function-property',
          ],
          'static-block',
          [
            'private-property',
            'private-accessor-property',
            'private-function-property',
          ],
          [
            'public-property',
            'public-accessor-property',
            'public-function-property',
          ],
          [
            'protected-property',
            'protected-accessor-property',
            'protected-function-property',
          ],
          ['static-method', 'static-get-method', 'static-set-method'],
          ['public-method', 'public-get-method', 'public-set-method'],
          ['protected-method', 'protected-get-method', 'protected-set-method'],
          ['private-method', 'private-get-method', 'private-set-method'],
        ],
        type: 'alphabetical',
      },
    ],
    // Sort enum members, since display order never comes from declaration order.
    // @see https://perfectionist.dev/rules/sort-enums
    'perfectionist/sort-enums': ['error', { type: 'alphabetical' }],
    // Sort the export statements of a barrel.
    // @see https://perfectionist.dev/rules/sort-exports
    'perfectionist/sort-exports': ['error', { type: 'alphabetical' }],
    // Sort interface members.
    // @see https://perfectionist.dev/rules/sort-interfaces
    'perfectionist/sort-interfaces': ['error', { type: 'alphabetical' }],
    // Sort the names inside each export statement.
    // @see https://perfectionist.dev/rules/sort-named-exports
    'perfectionist/sort-named-exports': ['error', { type: 'alphabetical' }],
    // Sort type literal members.
    // @see https://perfectionist.dev/rules/sort-object-types
    'perfectionist/sort-object-types': ['error', { type: 'alphabetical' }],
    // Sort union members.
    // @see https://perfectionist.dev/rules/sort-union-types
    'perfectionist/sort-union-types': ['error', { type: 'alphabetical' }],
  };
}
