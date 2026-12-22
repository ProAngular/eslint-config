import path from 'node:path';

import js from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import angular from 'angular-eslint';
import type { Linter } from 'eslint';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import jsdoc from 'eslint-plugin-jsdoc';
import perfectionist from 'eslint-plugin-perfectionist';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

import {
  IMPORT_RULES,
  ROUTE_IMPORT_RULES,
  SHARED_IMPORT_RULES,
  createBoundaryRules,
} from './rules/boundaries.ts';
import { SPEC_RULES } from './rules/specs.ts';
import { TEMPLATE_RULES } from './rules/templates.ts';
import { createTypeScriptRules } from './rules/typescript.ts';

/** What a repository tells the shared config about itself. */
export interface ConfigOptions {
  /** Extra ignore patterns, on top of the build output ignored by default. */
  ignores?: string[];
  /** The kebab-case selector prefix, for example `app`. */
  prefix: string;
  /**
   * The folder that holds `src/`, `api/` and `shared/`. Defaults to the
   * directory ESLint runs in, which is right for `ng lint` and npm scripts.
   */
  rootDirectory?: string;
}

const DEFAULT_IGNORES: string[] = [
  '**/.angular/',
  '**/.cache/',
  '**/coverage/',
  '**/dist/',
  '**/*.bundle.*',
  '**/*.min.*',
  'cypress/downloads/',
  'cypress/screenshots/',
  'cypress/videos/',
];

/** Folders whose own `tsconfig.json` can map `src/*` to something else. */
const PROJECT_FOLDERS: string[] = ['.scripts', 'api', 'cypress'];

/**
 * Builds the settings that resolve path aliases through one `tsconfig.json`.
 * The resolver also takes a list of projects, but it then drops their aliases
 * when ESLint's working directory is not the process's, as in some editors.
 */
function createResolverSettings(directory: string): Linter.Config['settings'] {
  return {
    'import-x/resolver-next': [
      createTypeScriptImportResolver({
        tsconfig: { configFile: path.join(directory, 'tsconfig.json') },
      }),
    ],
  };
}

/**
 * Builds the flat config for one repository. Pass the result to `defineConfig`
 * in `eslint.config.js`.
 */
export function createConfig(options: ConfigOptions): Linter.Config[] {
  const rootDirectory: string = options.rootDirectory ?? process.cwd();

  return defineConfig(
    globalIgnores([...DEFAULT_IGNORES, ...(options.ignores ?? [])]),
    {
      name: 'proangular/no-inline-config',
      // Make eslint-disable comments do nothing, and report each one.
      // @see https://eslint.org/docs/latest/use/configure/rules#disabling-inline-comments
      linterOptions: { noInlineConfig: true },
    },
    {
      name: 'proangular/typescript',
      files: ['**/*.ts'],
      extends: [
        js.configs.recommended,
        tseslint.configs.recommendedTypeChecked,
        tseslint.configs.stylisticTypeChecked,
        angular.configs.tsRecommended,
      ],
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir: rootDirectory,
        },
      },
      plugins: { 'import-x': importX, jsdoc, perfectionist },
      processor: angular.processInlineTemplates,
      settings: {
        'import-x/extensions': ['.ts'],
        'import-x/parsers': { '@typescript-eslint/parser': ['.ts'] },
        ...createResolverSettings(rootDirectory),
      },
      rules: {
        ...createTypeScriptRules(options.prefix),
        ...createBoundaryRules(rootDirectory),
        ...IMPORT_RULES,
      },
    },
    PROJECT_FOLDERS.map((folder: string): Linter.Config => ({
      name: `proangular/resolver/${folder}`,
      files: [`${folder}/**/*.ts`],
      settings: createResolverSettings(path.join(rootDirectory, folder)),
    })),
    {
      name: 'proangular/routes',
      files: ['src/**/*.route.ts'],
      rules: ROUTE_IMPORT_RULES,
    },
    {
      name: 'proangular/shared',
      files: ['shared/**/*.ts'],
      rules: SHARED_IMPORT_RULES,
    },
    {
      name: 'proangular/specs',
      files: ['**/*.spec.ts'],
      extends: [vitest.configs.recommended],
      rules: SPEC_RULES,
    },
    {
      name: 'proangular/templates',
      files: ['**/*.html'],
      extends: [
        angular.configs.templateRecommended,
        angular.configs.templateAccessibility,
      ],
      rules: TEMPLATE_RULES,
    },
  );
}
