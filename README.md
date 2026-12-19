# animejs-editor-kit-pnpm-check

A minimal pnpm + Vite project to check how the Anime.js Editor Kit behaves with a frozen lockfile.

## Purpose

Running `npx @animatorkit/editor kit` adds a local tarball to `optionalDependencies` in `package.json`. The tarball lives in a gitignored directory, so it is not in the repository.

This project checks whether `pnpm install --frozen-lockfile` fails on a machine without Editor Kit, such as CI or Netlify, where frozen installs are the default.

## Setup

This project uses the free editor, set up with `npx @animatorkit/editor` as described in the [installation guide](https://animejs.com/documentation/editor/getting-started/installation). The generated `vite.config.mjs`, `editor.config.json`, and `AGENTS.md` are unchanged. `src/main.js` has one animation with an `id`.

## Reproduce

1. On `main` (free editor only), confirm that a frozen install and a build pass:

   ```sh
   CI=true pnpm install --frozen-lockfile
   pnpm build
   ```

2. On a branch, a developer with an Editor Kit seat runs `npx @animatorkit/editor kit`. Commit the changes to `package.json` and `pnpm-lock.yaml`. Leave the gitignored tarball out.
3. Clone that branch into a fresh directory without Editor Kit, and run:

   ```sh
   CI=true pnpm install --frozen-lockfile
   ```

   Check whether the install fails because the tarball is missing.

## Versions

- Node.js 26.15.0 and pnpm 12.28.0, pinned in `mise.toml` and `packageManager`
- Vite 8.4.4
- animejs 5.1.0
- @animatorkit/editor 1.2.0
