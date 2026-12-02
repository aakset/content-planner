import { fail, redirect } from '@sveltejs/kit';
import { kontoErstellen, sitzungErstellen, sitzungsCookieSetzen } from '#lib/server/konten.js';
import { pruefeKonto } from '#lib/server/pruefung.js';

export const actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const name = String(formData.get('name') ?? '').trim();
		const email = String(formData.get('email') ?? '').trim().toLowerCase();
		const passwort = String(formData.get('passwort') ?? '');

		// Das Passwort geht bei Fehlern nicht zurück ins Formular
		const fehler = pruefeKonto({ name, email, passwort });
		if (Object.keys(fehler).length > 0) {
			return fail(400, { name, email, fehler });
		}

		let token;
		try {
			const konto = await kontoErstellen({ name, email, passwort });
			if (!konto) {
				return fail(400, { name, email, fehler: { email: 'Diese E-Mail-Adresse hat schon ein Konto.' } });
			}
			token = await sitzungErstellen(konto.id);
		} catch (err) {
			console.error('Registrieren fehlgeschlagen:', err);
			return fail(500, { name, email, fehler: { allgemein: 'Das Konto konnte nicht erstellt werden. Versuch es nochmals.' } });
		}

		// Gleich angemeldet; als Nächstes ein Team wählen
		sitzungsCookieSetzen(cookies, token);
		redirect(303, '/team/beitreten');
	}
};
