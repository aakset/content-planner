import { fail, redirect } from '@sveltejs/kit';
import { kontoPruefen, sitzungErstellen, sitzungsCookieSetzen } from '#lib/server/konten.js';
import { toastAusAdresse } from '#lib/toast.js';

// Toast nach dem Abmelden («Du bist abgemeldet.»)
export function load({ url }) {
	return { toast: toastAusAdresse(url, []) };
}

export const actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const email = String(formData.get('email') ?? '').trim().toLowerCase();
		const passwort = String(formData.get('passwort') ?? '');

		/** @type {import('#lib/server/pruefung.js').KontoFehler} */
		const fehler = {};
		if (email === '') fehler.email = 'Gib deine E-Mail-Adresse ein.';
		if (passwort === '') fehler.passwort = 'Gib dein Passwort ein.';
		if (Object.keys(fehler).length > 0) {
			return fail(400, { email, fehler });
		}

		let token;
		try {
			const konto = await kontoPruefen(email, passwort);
			// Bewusst dieselbe Meldung für falsche E-Mail und falsches Passwort:
			// so lässt sich nicht herausfinden, welche E-Mail-Adressen ein Konto haben
			if (!konto) {
				return fail(400, { email, fehler: { allgemein: 'E-Mail oder Passwort stimmt nicht.' } });
			}
			token = await sitzungErstellen(konto.id);
		} catch (err) {
			console.error('Anmelden fehlgeschlagen:', err);
			return fail(500, { email, fehler: { allgemein: 'Die Anmeldung hat nicht geklappt. Versuch es später nochmals.' } });
		}

		sitzungsCookieSetzen(cookies, token);
		redirect(303, '/');
	}
};
