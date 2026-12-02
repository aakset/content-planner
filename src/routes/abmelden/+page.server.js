import { redirect } from '@sveltejs/kit';
import { sitzungLoeschen } from '#lib/server/konten.js';

// Abmelden geht nur per Formular (POST); wer die Adresse aufruft, landet im Dashboard.
export function load() {
	redirect(303, '/');
}

export const actions = {
	default: async ({ cookies }) => {
		const token = cookies.get('sitzung');
		if (token) {
			try {
				await sitzungLoeschen(token);
			} catch (err) {
				console.error('Abmelden fehlgeschlagen:', err);
			}
		}
		cookies.delete('sitzung', { path: '/' });
		redirect(303, '/login?meldung=abgemeldet');
	}
};
