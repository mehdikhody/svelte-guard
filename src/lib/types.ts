import type { RequestEvent } from '@sveltejs/kit';
import type { RouteId, RouteParams } from '$app/types';

type MaybePromise<T> = T | Promise<T>;

/** Every directory that holds a route, so `/(app)` and `/api` count too: `/a/b/c` gives `/a | /a/b | /a/b/c`. */
type Dirs<Id extends string, Prefix extends string = ''> = Id extends `/${infer Head}/${infer Rest}`
	? `${Prefix}/${Head}` | Dirs<`/${Rest}`, `${Prefix}/${Head}`>
	: `${Prefix}${Id}`;

/** A directory a guard can live in, as a route id (`/`, `/(app)`, `/users/[id]`, ...). */
export type GuardRoute = '/' | Dirs<RouteId>;

/** The routes a guard in `Dir` runs for: its own route and every route under it. */
type CoveredRoutes<Dir extends string> = Extract<RouteId, Dir | `${Dir}/${string}`>;

/** One `RequestEvent` per covered route, so checking `event.route.id` narrows `params`. */
type GuardEvent<Dir extends string> = string extends RouteId
	? RequestEvent // route types not generated yet
	: Dir extends '/'
		? RequestEvent // the root guard also runs for URLs that match no route
		: CoveredRoutes<Dir> extends infer Id
			? Id extends RouteId
				? RequestEvent<RouteParams<Id>, Id>
				: never
			: never;

/**
 * Decides access to a route and every route nested under it.
 *
 * Pass the guard's directory as a route id for typed `params` and `route.id`:
 * `Guard<'/users/[id]'>`. A `RequestEvent` type (e.g. from `./$types`) works too.
 */
export type Guard<Route extends GuardRoute | RequestEvent = RequestEvent> = (
	event: Route extends string ? GuardEvent<Route> : Route
) => MaybePromise<boolean>;

export type GuardHookOptions = {
	/**
	 * Runs when a guard returns `false`. Throw `redirect()` / `error()`, or return a `Response`.
	 * Defaults to `error(403, 'Forbidden')`.
	 */
	onDeny?: (event: RequestEvent, guardId: string) => MaybePromise<Response>;
};

export type Guards = Record<string, { guard: Guard }>;
export type GuardFile = { guard: Guard };
export type GlobFiles<T> = Record<string, () => Promise<T>>;
