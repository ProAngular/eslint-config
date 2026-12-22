import { globSync, readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { IMPORT_RULES, createBoundaryRules } from './boundaries.ts';
import { SPEC_RULES } from './specs.ts';
import { TEMPLATE_RULES } from './templates.ts';
import { createTypeScriptRules } from './typescript.ts';

const SOURCE_FILES: string[] = globSync('src/rules/*.ts').filter(
  (file: string): boolean => !file.endsWith('.spec.ts'),
);

/** Matches the line that sets a rule, with the two lines above it. */
const RULE_ENTRY: RegExp =
  /^(?<comment>.*)\n(?<link>.*)\n {2,4}'?(?<rule>[@a-z][\w@/-]*)'?: (?:\[$|\['|'(?:error|off)')/gm;

interface RuleEntry {
  comment: string;
  link: string;
  rule: string;
}

function readRuleEntries(): RuleEntry[] {
  return SOURCE_FILES.flatMap((file: string): RuleEntry[] =>
    [...readFileSync(file, 'utf8').matchAll(RULE_ENTRY)].map(
      (match: RegExpExecArray): RuleEntry => ({
        comment: match.groups?.['comment']?.trim() ?? '',
        link: match.groups?.['link']?.trim() ?? '',
        rule: match.groups?.['rule'] ?? '',
      }),
    ),
  );
}

describe('rules', (): void => {
  it('finds the entry of every rule in the source', (): void => {
    expect(
      readRuleEntries()
        .map(({ rule }: RuleEntry): string => rule)
        .sort(),
    ).toEqual(
      Object.keys({
        ...createBoundaryRules('.'),
        ...createTypeScriptRules('app'),
        ...IMPORT_RULES,
        ...SPEC_RULES,
        ...TEMPLATE_RULES,
      }).sort(),
    );
  });

  it.each(readRuleEntries())(
    'explains $rule in one line and links its documentation',
    ({ comment, link }: RuleEntry): void => {
      expect(comment).toMatch(/^\/\/ [A-Z].*\.$/);
      expect(link).toMatch(/^\/\/ @see https:\/\/\S+$/);
    },
  );
});
