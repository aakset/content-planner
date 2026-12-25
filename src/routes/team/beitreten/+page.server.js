import { fail, redirect } from '@sveltejs/kit';
import { teamBeitreten, teamErstellen } from '#lib/server/konten.js';

// «Team wählen» nach der Registrierung (Mockup S. 2): beitreten oder neu erstellen.
export function load({ locals }) {
	if (!locals.konto) redirect(303, '/login');
	if (locals.team) redirect(303, '/'); // schon in einem Team
	return { vorname: locals.konto.name.split(' ')[0] };
}

export const actions = {
	// Mit Einladungscode einem bestehenden Team beitreten
	beitreten: async ({ request, locals }) => {
		if (!locals.konto) redirect(303, '/login');
		const code = String((await request.formData()).get('code') ?? '').trim().toUpperCase();

		if (code === '') {
			return fail(400, { art: 'beitreten', wert: code, fehler: 'Gib einen Einladungscode ein.' });
		}

		let team;
		try {
			team = await teamBeitreten(code, locals.konto.id);
		} catch (err) {
			console.error('Team beitreten fehlgeschlagen:', err);
			return fail(500, { art: 'beitreten', wert: code, fehler: 'Das hat nicht geklappt. Versuch es nochmals.' });
		}
		if (!team) {
			return fail(400, { art: 'beitreten', wert: code, fehler: 'Diesen Einladungscode gibt es nicht. Noch kein Team? Erstelle rechts ein neues.' });
		}

		redirect(303, '/?meldung=willkommen');
	},

	// Neues Team erstellen; wer es erstellt, wird Admin
	erstellen: async ({ request, locals }) => {
		if (!locals.konto) redirect(303, '/login');
		const name = String((await request.formData()).get('teamname') ?? '').trim();

		if (name === '') {
			return fail(400, { art: 'erstellen', wert: name, fehler: 'Gib einen Teamnamen ein.' });
		}
		if (name.length > 60) {
			return fail(400, { art: 'erstellen', wert: name, fehler: 'Der Teamname darf höchstens 60 Zeichen lang sein.' });
		}

		try {
			await teamErstellen(name, locals.konto.id);
		} catch (err) {
			console.error('Team erstellen fehlgeschlagen:', err);
			return fail(500, { art: 'erstellen', wert: name, fehler: 'Das hat nicht geklappt. Versuch es nochmals.' });
		}

		redirect(303, '/?meldung=team-erstellt');
	}
};
