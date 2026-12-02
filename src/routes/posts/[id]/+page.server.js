import { error, fail, redirect } from '@sveltejs/kit';
import { postLaden, postLoeschen, postSpeichern } from '#lib/server/posts.js';
import { leseFormular, pruefePost } from '#lib/server/pruefung.js';
import { naechsterStatus } from '#lib/config.js';
import { imTeam, mitgliederIds } from '#lib/server/konten.js';

export async function load({ params, locals }) {
	const { team } = imTeam(locals);
	let post;
	try {
		post = await postLaden(params.id, team.id);
	} catch (err) {
		console.error('Post laden fehlgeschlagen:', err);
		error(503, 'Der Post konnte nicht geladen werden. Versuch es später nochmals.');
	}
	if (!post) {
		error(404, 'Diesen Post gibt es nicht.');
	}
	return { post };
}

export const actions = {
	// Formular «Post einplanen» bzw. «Änderungen speichern»
	speichern: async ({ request, params, locals }) => {
		const { team } = imTeam(locals);
		const werte = leseFormular(await request.formData());

		// Serverseitige Prüfung: bei Fehlern Formular mit den eingegebenen Werten wieder anzeigen
		let personen;
		try {
			personen = await mitgliederIds(team.id);
		} catch (err) {
			console.error('Mitglieder laden fehlgeschlagen:', err);
			/** @type {import('#lib/server/pruefung.js').Fehler} */
			const fehler = { allgemein: 'Der Post konnte nicht gespeichert werden. Versuch es nochmals.' };
			return fail(500, { werte, fehler });
		}
		const fehler = pruefePost(werte, personen);
		if (Object.keys(fehler).length > 0) {
			return fail(400, { werte, fehler });
		}

		let gefunden;
		try {
			gefunden = await postSpeichern(params.id, team.id, werte);
		} catch (err) {
			console.error('Post speichern fehlgeschlagen:', err);
			fehler.allgemein = 'Der Post konnte nicht gespeichert werden. Versuch es nochmals.';
			return fail(500, { werte, fehler });
		}
		if (!gefunden) {
			error(404, 'Diesen Post gibt es nicht.');
		}

		redirect(303, '/board?meldung=gespeichert');
	},

	// Knopf «Weiter zu …»: speichert alle Eingaben und setzt den Status eine Stufe weiter
	weiter: async ({ request, params, locals }) => {
		const { team } = imTeam(locals);
		const werte = leseFormular(await request.formData());

		// Die nächste Stufe richtet sich nach dem gespeicherten Status (davon hängt die Beschriftung ab)
		let post;
		let personen;
		try {
			post = await postLaden(params.id, team.id);
			personen = await mitgliederIds(team.id);
		} catch (err) {
			console.error('Post laden fehlgeschlagen:', err);
			/** @type {import('#lib/server/pruefung.js').Fehler} */
			const fehler = { allgemein: 'Der Status konnte nicht geändert werden. Versuch es nochmals.' };
			return fail(500, { werte, fehler });
		}
		if (!post) {
			error(404, 'Diesen Post gibt es nicht.');
		}
		const naechster = naechsterStatus(post.status);
		if (!naechster) {
			/** @type {import('#lib/server/pruefung.js').Fehler} */
			const fehler = { allgemein: 'Der Status konnte nicht geändert werden. Versuch es nochmals.' };
			return fail(400, { werte, fehler });
		}

		// Prüfen mit dem neuen Status. Bei Fehlern bleibt im Formular der bisherige Status gewählt.
		const neu = { ...werte, status: naechster.id };
		const fehler = pruefePost(neu, personen);
		if (Object.keys(fehler).length > 0) {
			return fail(400, { werte, fehler });
		}

		try {
			await postSpeichern(params.id, team.id, neu);
		} catch (err) {
			console.error('Post speichern fehlgeschlagen:', err);
			fehler.allgemein = 'Der Status konnte nicht geändert werden. Versuch es nochmals.';
			return fail(500, { werte, fehler });
		}

		redirect(303, `/board?meldung=status-${naechster.id}&id=${params.id}&vorher=${post.status}`);
	},

	// Knopf «Löschen» (die Rückfrage passiert vorher im Browser)
	loeschen: async ({ params, locals }) => {
		const { team } = imTeam(locals);
		try {
			await postLoeschen(params.id, team.id);
		} catch (err) {
			console.error('Post löschen fehlgeschlagen:', err);
			/** @type {import('#lib/server/pruefung.js').Fehler} */
			const fehler = { allgemein: 'Der Post konnte nicht gelöscht werden. Versuch es nochmals.' };
			return fail(500, { fehler });
		}
		redirect(303, '/board?meldung=geloescht');
	}
};
