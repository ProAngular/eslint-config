import type { Linter } from 'eslint';

/** One `no-restricted-imports` pattern and the message it reports. */
interface RestrictedImport {
  message: string;
  regex: string;
}

const PARENT_IMPORT: RestrictedImport = {
  regex: '^\\.\\.(/|$)',
  message: 'Import from another folder through its path alias, not with ../.',
};

const PAGE_IMPORT: RestrictedImport = {
  regex: '^(\\./|src/).*-page(\\.(js|ts))?$',
  message: 'Load a page component with import(), so it stays lazy.',
};

const PLATFORM_IMPORT: RestrictedImport = {
  regex: '^(@angular/|@firebase/|firebase($|[-/]))',
  message: 'shared/ is platform independent. Keep Angular and Firebase out.',
};

/**
 * Builds the whole `no-restricted-imports` entry for one kind of file. A later
 * config block replaces the list instead of adding to it, so every entry
 * repeats the ban on parent imports.
 */
function restrictImports(patterns: RestrictedImport[]): Linter.RulesRecord {
  return {
    // Forbid parent-relative imports, plus what the kind of file must not import.
    // @see https://eslint.org/docs/latest/rules/no-restricted-imports
    'no-restricted-imports': [
      'error',
      { patterns: [PARENT_IMPORT, ...patterns] },
    ],
  };
}

/** The import restrictions of every file without stricter ones below. */
export const IMPORT_RULES: Linter.RulesRecord = restrictImports([]);

/** Route files are the one place that loads pages, and only with `import()`. */
export const ROUTE_IMPORT_RULES: Linter.RulesRecord = restrictImports([
  PAGE_IMPORT,
]);

/** `shared/` runs in the browser and in Functions, so it imports neither. */
export const SHARED_IMPORT_RULES: Linter.RulesRecord = restrictImports([
  PLATFORM_IMPORT,
]);

/**
 * Builds the rules that follow an import to the file it resolves to. That is
 * how they tell the `src/` alias inside `api/` from the app's own `src/`.
 */
export function createBoundaryRules(rootDirectory: string): Linter.RulesRecord {
  return {
    // Forbid circular imports, including a file importing its own barrel.
    // @see https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-cycle.md
    'import-x/no-cycle': 'error',
    // Keep src/, api/ and shared/ apart, and pages behind their route file.
    // @see https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-restricted-paths.md
    'import-x/no-restricted-paths': [
      'error',
      {
        basePath: rootDirectory,
        zones: [
          {
            target: './src',
            from: './api',
            message: 'src/ never imports from api/. Move the code to shared/.',
          },
          {
            target: './api',
            from: './src',
            message: 'api/ never imports from src/. Move the code to shared/.',
          },
          {
            target: './shared',
            from: ['./api', './src'],
            message: 'shared/ never imports from src/ or api/.',
          },
          // A page's own specs are the one other place that needs the class.
          {
            target: './src/**/!(*.cy|*.route|*.spec).ts',
            from: './src/app/pages/**/*-page.ts',
            message: 'Only the route file of a page imports it, with import().',
          },
        ],
      },
    ],
  };
}
