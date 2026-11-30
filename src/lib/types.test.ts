// Type-level tests, checked by `npm run check` against the demo app's routes.
import type { RequestEvent } from '@sveltejs/kit';
import { expectTypeOf, test } from 'vitest';
import type { Guard } from './index.js';

test('a route id types params and route.id', () => {
	type Event = Parameters<Guard<'/(app)/users/[id]'>>[0];
	expectTypeOf<Event['params']>().toEqualTypeOf<{ id: string }>();
	expectTypeOf<Event['route']['id']>().toEqualTypeOf<'/(app)/users/[id]'>();
});

test('a guard covers nested routes, and route.id narrows params', () => {
	const guard: Guard<'/api/users'> = (event) => {
		if (event.route.id === '/api/users/[id]') {
			expectTypeOf(event.params.id).toEqualTypeOf<string>();
		}
		return true;
	};
	void guard;
});

test('directories without + files are valid guard routes', () => {
	expectTypeOf<
		Parameters<Guard<'/(app)/(beta)'>>[0]['route']['id']
	>().toEqualTypeOf<'/(app)/(beta)/labs'>();
	expectTypeOf<Parameters<Guard<'/api'>>[0]['route']['id']>().toEqualTypeOf<
		'/api/users' | '/api/users/[id]'
	>();
});

test('the root guard and the default get a plain RequestEvent', () => {
	expectTypeOf<Parameters<Guard<'/'>>[0]>().toEqualTypeOf<RequestEvent>();
	expectTypeOf<Parameters<Guard>[0]>().toEqualTypeOf<RequestEvent>();
});

test('a RequestEvent type still works', () => {
	type Custom = RequestEvent<{ id: string }, '/(app)/users/[id]'>;
	expectTypeOf<Parameters<Guard<Custom>>[0]>().toEqualTypeOf<Custom>();
});

test('unknown routes are rejected', () => {
	// @ts-expect-error not a directory in src/routes
	const guard: Guard<'/dashbord'> = () => true;
	void guard;
});
