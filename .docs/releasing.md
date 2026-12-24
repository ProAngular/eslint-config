# Releasing

Merging a pull request that changes the version in `package.json` releases the
package. Nobody tags or publishes by hand after the first-time setup below.

## Making a release

1. Work on a branch named for the version, such as `v22.1.0`.
2. Set the version with `npm version 22.1.0 --no-git-tag-version`, which updates
   `package.json` and `package-lock.json`.
3. Open a pull request to `main` titled `vX.Y.Z - Short description` and wait
   for the Verify workflow to pass.
4. Squash merge it.

The Release workflow then creates the `vX.Y.Z` tag and publishes that tag to npm
with provenance. It does not repeat the checks, so the pull request is the only
gate. If the tag already exists it stops without publishing.

If publishing fails after the tag was created, fix the cause and use "Re-run
failed jobs" on that run. A new run finds the tag and publishes nothing.

The major version matches the Angular major the rules are written for, so
`22.x.x` goes with Angular 22.

## First-time setup

The workflow signs in to npm through
[trusted publishing](https://docs.npmjs.com/trusted-publishers), so the
repository stores no npm token. A trusted publisher is set up in the settings of
an existing package, which means the very first upload is manual.

1. From the release branch, publish a release candidate with an npm account that
   can publish to the `@proangular` scope, then restore the version:

   ```sh
   npm version 22.0.0-rc.0 --no-git-tag-version
   npm publish --tag next
   npm version 22.0.0 --no-git-tag-version
   ```

2. Trust the Release workflow. `--allow-publish` matters, because npm otherwise
   only lets a new trusted publisher stage a release for approval:

   ```sh
   npm trust github @proangular/eslint-config --repo ProAngular/eslint-config --file release.yml --allow-publish
   ```

3. In the GitHub repository settings, protect `main`: require a pull request and
   the Verify check, and allow only squash merging.
4. Merge the release pull request within two days. npm drops a trusted publisher
   that has not published by then.
5. Once the release is on npm, set the package's publishing access to require
   two-factor authentication and disallow tokens.
