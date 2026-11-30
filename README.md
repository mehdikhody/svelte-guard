# svelte-guard

Route guards for SvelteKit. Put a `-guard.ts` file in a route directory, and it decides who can reach that route and every route under it. Guards run in the server `handle` hook, before any `load` function, form action or `+server` handler.

```text
src/routes/
├── admin/
│   ├── -guard.ts          # runs for /admin and everything below it
│   ├── settings/
│   │   ├── -guard.ts      # runs after the /admin guard, for /admin/settings/**
│   │   └── +page.svelte
│   └── +page.svelte
└── login/
    ├── -guard.ts          # sends signed-in users away from /login
    └── +page.svelte
```

## Why not check auth in a layout?

A layout's server `load` runs in parallel with the page's `load`, so the page can query the database before the layout decides the user is not allowed in. A guard in `handle` runs first and stops the request before any of that happens.

This video explains the problem in detail: [The Problem with Using Layouts for Auth](https://www.youtube.com/watch?v=UbhhJWV3bmI).

[![The Problem with Using Layouts for Auth](https://img.youtube.com/vi/UbhhJWV3bmI/0.jpg)](https://www.youtube.com/watch?v=UbhhJWV3bmI)

## Install

```bash
npm install svelte-guard
```

Requires SvelteKit 3 and Svelte 5. Use `svelte-guard@1` with SvelteKit 2.

## Quick start

**1. Register the hook** in `src/hooks.server.ts`:

```ts
import { createGuardHook } from 'svelte-guard';

export const handle = createGuardHook(import.meta.glob('./routes/**/-guard.{ts,js}'));
```

**2. Add a guard** next to the route it protects:

```ts
// src/routes/admin/-guard.ts
import type { Guard } from 'svelte-guard';

export const guard: Guard = ({ locals }) => locals.user?.role === 'admin';
```

Return `true` to let the request through. Return `false` to deny it (a 403 by default; see [`onDeny`](#ondeny)). You can also throw `redirect()` or `error()` from `@sveltejs/kit` to answer the request yourself.

## How guards run

- A guard covers its own route and every route nested under it. `routes/api/-guard.ts` runs for `/api` and `/api/users`, but not for `/apiary`.
- When several guards cover a route, they run parent first, and the first one that denies stops the request.
- Route groups count as directories: `routes/(app)/-guard.ts` covers everything inside `(app)`.
- A guard at `routes/-guard.ts` covers every request, including URLs that match no route.
- Guard files are loaded once, on the first request.
- A `-guard` file that does not export a `guard` function throws when guards load, so a typo can't leave a route open.

## Examples

### Redirect to the login page

```ts
// src/routes/dashboard/-guard.ts
import type { Guard } from 'svelte-guard';
import { redirect } from '@sveltejs/kit';

export const guard: Guard = ({ locals }) => {
	if (!locals.session) redirect(307, '/login');
	return true;
};
```

### Protect an API with a bearer token

```ts
// src/routes/api/-guard.ts
import type { Guard } from 'svelte-guard';
import { API_TOKEN } from '$app/env/private';

export const guard: Guard = ({ request }) => {
	return request.headers.get('Authorization') === `Bearer ${API_TOKEN}`;
};
```

### Typed route params

Pass the guard's directory as a route id, and `params` and `route.id` are typed for the routes it covers. The id autocompletes, and a typo is a type error.

```ts
// src/routes/users/[id]/-guard.ts
import type { Guard } from 'svelte-guard';

export const guard: Guard<'/users/[id]'> = ({ params, locals }) => params.id === locals.user?.id;
```

A guard also covers nested routes, so its event is a union of those routes. Checking `route.id` narrows `params`:

```ts
// src/routes/projects/-guard.ts
export const guard: Guard<'/projects'> = (event) => {
	if (event.route.id === '/projects/[slug]') return canSee(event.locals.user, event.params.slug);
	return !!event.locals.user;
};
```

Use the full route id, including route groups: `Guard<'/(app)/admin'>`. Directories without `+` files, like a group that only holds a `-guard.ts`, work too. `Guard` with no argument, or `Guard<'/'>`, gets a plain `RequestEvent`. A `RequestEvent` type from `./$types` is also accepted.

The route id has to be written out: SvelteKit only generates types for `+` files, so it can't infer them for a `-guard.ts` from its location. `locals` stays your global `App.Locals`. A parent guard always runs first, so a child guard can rely on its checks at runtime, but the type system doesn't know that (`locals.user` is still optional in the child).

## Options

### `onDeny`

Runs when a guard returns `false`. It receives the request event and the id of the guard that denied it (such as `/admin`). Throw `redirect()` or `error()`, or return a `Response`.

```ts
// src/hooks.server.ts
import { createGuardHook } from 'svelte-guard';
import { error, redirect } from '@sveltejs/kit';

export const handle = createGuardHook(import.meta.glob('./routes/**/-guard.{ts,js}'), {
	onDeny: (event) => {
		if (!event.locals.user) redirect(307, `/login?next=${encodeURIComponent(event.url.pathname)}`);
		error(403, 'Forbidden');
	}
});
```

### Combining with other hooks

Use `sequence` and put the hook that sets `locals.user` before the guards:

```ts
// src/hooks.server.ts
import { sequence } from '@sveltejs/kit/hooks';
import { createGuardHook } from 'svelte-guard';
import { AuthHook } from '#lib/server/hooks/auth.hook.ts';

export const handle = sequence(
	AuthHook,
	createGuardHook(import.meta.glob('./routes/**/-guard.{ts,js}'))
);
```

## What guards don't protect

Guards only see requests that reach the SvelteKit server. Keep these cases in mind:

- **Client-side navigation without a server `load`.** The browser only asks the server during a client-side navigation when a server `load` needs to run. Otherwise the guard never sees it. The simplest fix is a root `+layout.server.ts` that reads `url.pathname`, which makes it re-run on every navigation:

  ```ts
  // src/routes/+layout.server.ts
  export const load = ({ locals, url }) => ({ user: locals.user, path: url.pathname });
  ```

- **Remote functions.** For a remote function call, `event.route.id` comes from a header the client sends, so a caller can make the request look like it belongs to an unguarded route. Every remote function must check auth itself. Guards can tell these requests apart with `event.isRemoteRequest`.
- **Prerendered pages.** A page with `prerender = true` is rendered once at build time and served as a static file. Its guard runs only during the build, with no user's cookies or headers. Don't prerender guarded pages.
- **Static sites.** `adapter-static` has no server at runtime, so guards can't protect anything. Use your host's access control instead.

Guards work with every adapter that runs server code: `adapter-node`, Vercel, Netlify, Cloudflare and others. On edge runtimes, the guard code itself must avoid Node-only APIs.

## Error pages

A denial in the hook (`error()` from a guard or `onDeny`) happens before any route renders, so SvelteKit shows `src/error.html` instead of `+error.svelte`. A denied client-side navigation reloads the page and shows the same file. Add a `src/error.html` using `%sveltekit.status%` and `%sveltekit.error.message%` to style it. Redirects aren't affected.

## Demo

This repository's `src/routes` is a working example. Run `npm run dev` and sign in as different demo users:

| Route                    | Guard pattern                                       |
| ------------------------ | --------------------------------------------------- |
| `/login`                 | guest only: signed-in users are redirected away     |
| `/(app)/**`              | route group: any signed-in user                     |
| `/admin`                 | role check                                          |
| `/admin/billing`         | child guard stricter than its parent                |
| `/(app)/(beta)/labs`     | feature flag on a group with no `+` files           |
| `/users/[id]`            | ownership, with `Guard<'/(app)/users/[id]'>`        |
| `/api/**`                | bearer token; `onDeny` answers 401 or 403 JSON      |
| `DELETE /api/users/[id]` | per-method rule: only a write token may change data |

## VS Code tab labels

Every guard file is named `-guard.ts`. This setting labels editor tabs with the directory name instead:

```json
{
	"workbench.editor.customLabels.enabled": true,
	"workbench.editor.customLabels.patterns": {
		"**/src/routes/**/-guard.{ts,js}": "${dirname} - Guard"
	}
}
```

## Contributing

Issues and pull requests are welcome on [GitHub](https://github.com/mehdikhody/svelte-guard). This repository is a SvelteKit app: the library lives in `src/lib`, and `src/routes` is a small demo. Before opening a pull request, run:

```bash
npm run lint && npm run check   # formatting, lint, types (including the type tests)
npm run test:unit -- --run     # unit tests
npx playwright install chromium && npm run test:e2e   # end-to-end tests against the demo
```

## License

MIT. See [LICENSE](https://github.com/mehdikhody/svelte-guard/blob/master/LICENSE).
