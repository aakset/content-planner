// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		/** Von hooks.server.js gesetzt: angemeldetes Konto und sein Team (oder null). */
		interface Locals {
			konto: import('#lib/server/konten.js').Konto | null;
			team: import('#lib/server/konten.js').Team | null;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
