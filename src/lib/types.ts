import type { RequestEvent } from '@sveltejs/kit';

type MaybePromise<T> = T | Promise<T>;

/**
 * Decides access to a route and every route nested under it.
 * Pass the route's own `RequestEvent` from `./$types` for typed `params`.
 */
export type Guard<Event extends RequestEvent = RequestEvent> = (
	event: Event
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
