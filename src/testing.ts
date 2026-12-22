import { globSync } from 'node:fs';
import path from 'node:path';

import { ESLint } from 'eslint';

import { createConfig } from './create-config.ts';

/** The workspace every fixture lives in, laid out like a real project. */
export const FIXTURES_DIRECTORY: string = path.resolve('fixtures');

const RULES_DIRECTORY: string = 'src/rules/';

/** Lists fixture files relative to the workspace, with forward slashes. */
export function listFixtures(pattern: string): string[] {
  return globSync(pattern, { cwd: FIXTURES_DIRECTORY })
    .map((file: string): string => file.replaceAll('\\', '/'))
    .filter((file: string): boolean => /\.(html|ts)$/.test(file))
    .sort();
}

/** Tells whether a fixture is wrong on purpose, from its file or folder name. */
export function isBadFixture(file: string): boolean {
  return file
    .split('/')
    .some((segment: string): boolean => segment.startsWith('bad'));
}

/** Reads the rule a fixture belongs to from its folder. */
export function readRuleId(file: string): string {
  return path.posix.dirname(file).slice(RULES_DIRECTORY.length);
}

/**
 * Creates ESLint for the workspace. Its working directory is not the one the
 * tests run in, which is also how some editors run it.
 */
export function createFixtureLinter(fix: boolean = false): ESLint {
  return new ESLint({
    cwd: FIXTURES_DIRECTORY,
    fix,
    overrideConfig: createConfig({
      ignores: ['vendor/'],
      prefix: 'demo-app',
      rootDirectory: FIXTURES_DIRECTORY,
    }),
    overrideConfigFile: true,
  });
}

/** Lints the whole workspace once and keys each result by its relative path. */
export async function lintFixtures(): Promise<Map<string, ESLint.LintResult>> {
  const results: ESLint.LintResult[] = await createFixtureLinter().lintFiles([
    '.',
  ]);

  return new Map<string, ESLint.LintResult>(
    results.map((result: ESLint.LintResult): [string, ESLint.LintResult] => [
      path.relative(FIXTURES_DIRECTORY, result.filePath).replaceAll('\\', '/'),
      result,
    ]),
  );
}
