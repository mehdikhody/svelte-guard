import type { DemoUser } from './demo/users.ts';

// See https://svelte.dev/docs/kit/types#app
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user?: DemoUser;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
