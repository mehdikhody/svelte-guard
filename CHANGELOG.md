# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.1.0] - 2026-11-30

### Changed

- The package no longer declares `@sveltejs/kit` and `svelte` as peer dependencies, so npm doesn't check their versions at install time. SvelteKit 3 and Svelte 5 are still required.

## [2.0.0] - 2026-11-30

### Added

- `onDeny` option for `createGuardHook`, to choose what a denied request gets (a redirect, a 401, a custom `Response`). The default is still a 403.
- Route-typed guards: `Guard<'/users/[id]'>` types `params` and `route.id` for every route the guard covers, autocompletes route ids, and rejects typos. A `RequestEvent` type from `./$types` works too.
- `GuardHookOptions` type export.
- A `default` export condition, so tools without Svelte support (plain Node, `tsx`, Vitest without the Svelte plugin) can resolve the package.

### Changed

- **Breaking:** requires SvelteKit 3 (`@sveltejs/kit` is now a peer dependency). Stay on 1.x for SvelteKit 2.
- **Breaking:** a `-guard` file that doesn't export a `guard` function now throws when guards load, instead of being skipped silently, which left its route unprotected.
- Guards run parent first. Before, the order followed file names, so a guard inside a route group could run before the root guard.

### Removed

- **Breaking:** the undocumented `event.locals.guards`.

### Fixed

- A guard only covers its own route and the routes nested under it. Before, `routes/api/-guard.ts` also ran for `/apiary` and `/api-docs`.
- Guard files load once, even when there are none or when the first requests arrive at the same time.
- Files the glob catches that aren't guards, such as `-guard.test.ts`, are skipped instead of imported on the server.

[Unreleased]: https://github.com/mehdikhody/svelte-guard/compare/v2.1.0...HEAD
[2.1.0]: https://github.com/mehdikhody/svelte-guard/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/mehdikhody/svelte-guard/compare/v1.1.1...v2.0.0
