import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type { ESLint } from 'eslint';
import prettierConflicts from 'eslint-config-prettier';
import { type Options, check, format, resolveConfig } from 'prettier';
import { describe, expect, it } from 'vitest';

import {
  FIXTURES_DIRECTORY,
  createFixtureLinter,
  isBadFixture,
  listFixtures,
} from './testing.ts';

const FIXER: ESLint = createFixtureLinter(true);
const FIXTURES: string[] = listFixtures('{api,shared,src}/**');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

async function readEnabledRules(file: string): Promise<string[]> {
  const config: unknown = await FIXER.calculateConfigForFile(file);
  if (!isRecord(config) || !isRecord(config['rules'])) {
    throw new Error(`${file} has no config.`);
  }
  return Object.entries(config['rules'])
    .filter(
      ([, entry]: [string, unknown]): boolean =>
        Array.isArray(entry) && entry[0] !== 0,
    )
    .map(([rule]: [string, unknown]): string => rule);
}

async function readPrettierOptions(filepath: string): Promise<Options> {
  return {
    ...(await resolveConfig(path.resolve('package.json'))),
    ...(filepath.endsWith('.html') ? { parser: 'angular' } : {}),
    filepath,
  };
}

async function fix(code: string, filePath: string): Promise<string> {
  const results: ESLint.LintResult[] = await FIXER.lintText(code, { filePath });
  return results[0]?.output ?? code;
}

describe('the Prettier config', (): void => {
  it.each(['src/main.ts', 'src/main.spec.ts', 'src/main.html'])(
    'has no rule for %s that Prettier conflicts with',
    async (file: string): Promise<void> => {
      const enabled: string[] = await readEnabledRules(file);

      expect(enabled.length).toBeGreaterThan(0);
      expect(
        enabled.filter(
          (rule: string): boolean => rule in prettierConflicts.rules,
        ),
      ).toEqual([]);
    },
  );

  it.each(FIXTURES.filter((file: string): boolean => !isBadFixture(file)))(
    'accepts %s, which lints clean',
    async (file: string): Promise<void> => {
      const filePath: string = path.join(FIXTURES_DIRECTORY, file);
      const code: string = await readFile(filePath, 'utf8');

      await expect(
        check(code, await readPrettierOptions(filePath)),
      ).resolves.toBe(true);
    },
  );

  it.each(FIXTURES.filter(isBadFixture))(
    'and the lint fixes settle on one result for %s',
    async (file: string): Promise<void> => {
      const filePath: string = path.join(FIXTURES_DIRECTORY, file);
      const options: Options = await readPrettierOptions(filePath);
      const formatted: string = await format(
        await fix(await readFile(filePath, 'utf8'), filePath),
        options,
      );

      const again: string = await fix(formatted, filePath);

      expect(again).toBe(formatted);
      await expect(check(again, options)).resolves.toBe(true);
    },
  );
});
