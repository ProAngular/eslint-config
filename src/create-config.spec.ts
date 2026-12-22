import { ESLint, type Linter } from 'eslint';
import { describe, expect, it } from 'vitest';

import { createConfig } from './create-config.ts';
import { createBoundaryRules } from './rules/boundaries.ts';
import { SPEC_RULES } from './rules/specs.ts';
import { TEMPLATE_RULES } from './rules/templates.ts';
import { createTypeScriptRules } from './rules/typescript.ts';
import {
  createFixtureLinter,
  isBadFixture,
  lintFixtures,
  listFixtures,
  readRuleId,
} from './testing.ts';

const RESULTS: Map<string, ESLint.LintResult> = await lintFixtures();

const RULE_FIXTURES: string[] = listFixtures('src/rules/**');
const BAD_RULE_FIXTURES: string[] = RULE_FIXTURES.filter(isBadFixture);
const GOOD_FIXTURES: string[] = listFixtures('{api,shared,src}/**').filter(
  (file: string): boolean => !isBadFixture(file),
);

/** The rules this package sets itself. Boundary fixtures live in real folders. */
const OWN_RULES: Array<[string, Linter.RuleEntry | undefined]> = Object.entries(
  { ...createTypeScriptRules('app'), ...SPEC_RULES, ...TEMPLATE_RULES },
);

const BOUNDARY_CASES: Array<[string, string]> = [
  ['api/src/bad-imports-app.ts', 'import-x/no-restricted-paths'],
  ['shared/bad-imports-angular.ts', 'no-restricted-imports'],
  ['shared/bad-imports-api.ts', 'import-x/no-restricted-paths'],
  ['shared/bad-imports-firebase-admin.ts', 'no-restricted-imports'],
  ['shared/bad-imports-firebase.ts', 'no-restricted-imports'],
  ['shared/bad-imports-src.ts', 'import-x/no-restricted-paths'],
  ['src/app/bad-barrel/left.ts', 'import-x/no-cycle'],
  ['src/app/bad-cycle/first.ts', 'import-x/no-cycle'],
  ['src/app/bad-cycle/second.ts', 'import-x/no-cycle'],
  ['src/app/bad-imports-api.ts', 'import-x/no-restricted-paths'],
  ['src/app/bad-lazy-page.ts', 'import-x/no-restricted-paths'],
  ['src/app/bad-parent-import.ts', 'no-restricted-imports'],
  ['src/app/bad-static-page.ts', 'import-x/no-restricted-paths'],
  ['src/app/pages/faq/bad-static.route.ts', 'no-restricted-imports'],
];

function readMessages(file: string): Linter.LintMessage[] {
  const result: ESLint.LintResult | undefined = RESULTS.get(file);
  if (result === undefined) {
    throw new Error(`${file} was not linted.`);
  }
  return result.messages;
}

function readReportedRules(file: string): Array<null | string> {
  return readMessages(file).map(
    (message: Linter.LintMessage): null | string => message.ruleId,
  );
}

describe('createConfig', (): void => {
  it.each(BAD_RULE_FIXTURES)('reports %s', (file: string): void => {
    expect(readReportedRules(file)).toContain(readRuleId(file));
  });

  it.each(BOUNDARY_CASES)(
    'reports %s with %s',
    (file: string, rule: string): void => {
      expect(readReportedRules(file)).toContain(rule);
    },
  );

  it.each(GOOD_FIXTURES)('passes %s', (file: string): void => {
    expect(readMessages(file)).toEqual([]);
  });

  it('has a passing fixture for every rule it sets', (): void => {
    const covered: Set<string> = new Set<string>(
      RULE_FIXTURES.filter((file: string): boolean => !isBadFixture(file)).map(
        readRuleId,
      ),
    );

    expect(
      OWN_RULES.map(([rule]: [string, unknown]): string => rule).filter(
        (rule: string): boolean => !covered.has(rule),
      ),
    ).toEqual([]);
  });

  it('has a failing fixture for every rule it turns on', (): void => {
    const covered: Set<string> = new Set<string>(
      BAD_RULE_FIXTURES.map(readRuleId),
    );

    expect(
      OWN_RULES.filter(
        ([, entry]: [string, unknown]): boolean => entry !== 'off',
      )
        .map(([rule]: [string, unknown]): string => rule)
        .filter((rule: string): boolean => !covered.has(rule)),
    ).toEqual([]);
  });

  it('has a boundary case for every boundary rule', (): void => {
    const covered: Set<string> = new Set<string>(
      BOUNDARY_CASES.map(([, rule]: [string, string]): string => rule),
    );

    expect([...covered].sort()).toEqual(
      [
        ...Object.keys(createBoundaryRules('.')),
        'no-restricted-imports',
      ].sort(),
    );
  });

  it('reports rules as errors, never as warnings', (): void => {
    const warnings: Array<null | string> = [...RESULTS.keys()]
      .flatMap(readMessages)
      .filter((message: Linter.LintMessage): boolean => message.severity === 1)
      .map((message: Linter.LintMessage): null | string => message.ruleId);

    // ESLint itself warns about each ignored eslint-disable comment.
    expect(warnings).toEqual([null]);
  });

  it('gives an eslint-disable comment no effect', (): void => {
    expect(readReportedRules('src/app/bad-disable-comment.ts')).toEqual([
      null,
      'no-console',
    ]);
  });

  it('adds the ignores it is given to the default ones', async (): Promise<void> => {
    const linter: ESLint = createFixtureLinter();

    await expect(linter.isPathIgnored('dist/main.ts')).resolves.toBe(true);
    await expect(linter.isPathIgnored('vendor/main.ts')).resolves.toBe(true);
    await expect(linter.isPathIgnored('src/main.ts')).resolves.toBe(false);
  });

  it('uses the working directory as the root by default', async (): Promise<void> => {
    const linter: ESLint = new ESLint({
      overrideConfig: createConfig({ prefix: 'app' }),
      overrideConfigFile: true,
    });
    const results: ESLint.LintResult[] = await linter.lintFiles([
      'src/index.ts',
    ]);

    expect(
      results.flatMap(
        (result: ESLint.LintResult): Linter.LintMessage[] => result.messages,
      ),
    ).toEqual([]);
  });
});
