# @proangular/eslint-config

Shared [ESLint](https://eslint.org) flat config for Angular and TypeScript
projects. It checks TypeScript with type information, Angular templates (inline
ones too), spec files, JSDoc and the import boundaries between `src/`, `api/`
and `shared/`. A repository only adds its selector prefix and its ignores.

## Setup

1. Install the package. npm adds ESLint and TypeScript with it if the project
   doesn't have them, because both are peer dependencies:

   ```sh
   npm install -D @proangular/eslint-config
   ```

2. Create `eslint.config.js` in the root of the repository:

   ```js
   import { createConfig } from '@proangular/eslint-config';
   import { defineConfig } from 'eslint/config';

   export default defineConfig(
     createConfig({ prefix: 'app', ignores: ['public/'] }),
   );
   ```

   The file is an ES module. If `package.json` says `"type": "commonjs"`, which
   `npm init` writes, change it to `"module"`.

3. In an Angular project, add the lint target to `angular.json` so `ng lint`
   works:

   ```json
   "lint": {
     "builder": "@angular-eslint/builder:lint",
     "options": {
       "lintFilePatterns": ["**/*.ts", "**/*.html"],
       "maxWarnings": 0
     }
   }
   ```

   Anywhere else, use a script: `"lint": "eslint . --max-warnings=0"`.

Every linted TypeScript file has to belong to a `tsconfig.json`, spec files
included, because the rules read types.

## Options

- `prefix` (required): the kebab-case selector prefix. With `my-app`, components
  are `<my-app-card>` and directives are `[myAppFocus]`.
- `ignores`: extra patterns to skip. `node_modules/`, `dist/`, `coverage/`,
  `.angular/`, `.cache/`, minified files and Cypress output are skipped already.
- `rootDirectory`: the folder that holds `src/`, `api/` and `shared/`. It
  defaults to the directory ESLint runs in, so set it to `import.meta.dirname`
  if ESLint is ever started from somewhere else.

## What it checks

Everything is an error. Each rule has a comment and a link to its documentation
in [src/rules](src/rules).

- The recommended and stylistic type-checked presets from typescript-eslint,
  plus the recommended presets from ESLint, angular-eslint (TypeScript,
  templates and template accessibility) and the Vitest plugin for `*.spec.ts`.
- Explicit types on variables, class fields, parameters and return values. No
  `any`, no non-null assertions and no unsafe casts. Names ending in `Codec`
  need no annotation, because a codec is the source of its type.
- String enums only, and a `switch` that handles every member.
- Class members in order: constructor, static fields, private, public and
  protected fields, static methods, then public, protected and private methods.
  They're alphabetical inside each group, except that a field always comes after
  the fields it reads.
- Alphabetical enum members, interface members, unions, barrel exports and
  template attributes. Object literals keep their order.
- JSDoc on exported declarations and on Angular inputs, outputs and models.
- No `../` imports and no circular imports.
- `src/` and `api/` never import each other, and `shared/` imports neither of
  them, nor Angular or Firebase.
- Page components (`src/app/pages/**/*-page.ts`) are loaded with `import()` from
  their route file, and nowhere else except their own specs.

An `eslint-disable` comment does nothing and gets reported. If a rule really has
to change, change it in `eslint.config.js` with the reason next to it.

It has no formatting rules that conflict with Prettier, and it leaves import
order to `@proangular/prettier-config`.

### Importing the routing barrel from a page

A page that imports `src/app/routing` is reported as a circular import when that
barrel also exports the routes, because the route loads the page. Import the
file you need instead, such as `src/app/routing/page-urls`.

## Adding rules

Add config blocks after the shared one:

```js
export default defineConfig(createConfig({ prefix: 'app' }), {
  files: ['src/app/scenes/**/*.ts'],
  // Scene noise is integer arithmetic.
  rules: { 'no-bitwise': 'off' },
});
```

Don't set `no-restricted-syntax` or `no-restricted-imports` in your own block.
ESLint replaces the whole list instead of adding to it, so the shared checks
would switch off. For extra import limits, use
`@typescript-eslint/no-restricted-imports`, which this config leaves free.

## Versions

The major version matches the Angular major the rules are written for, so
`22.x.x` goes with Angular 22.

## Development

You need the Node and npm versions listed under `engines` in `package.json`.

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

The tests lint the files in `fixtures/`, a small workspace laid out like a real
project. A file or folder whose name starts with `bad` has to be reported, and
every other file has to pass. When you add a rule, add a `bad.ts` and a
`good.ts` in `fixtures/src/rules/<rule>/`. The tests fail if either one is
missing.

See [Releasing](.docs/releasing.md) for how a version gets to npm.

## License

[MIT](LICENSE)
