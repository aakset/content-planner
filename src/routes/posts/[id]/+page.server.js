import { error, fail, redirect } from '@sveltejs/kit';
import { postLaden, postLoeschen, postSpeichern } from '#lib/server/posts.js';
import { kategorieAusFormular, leseFormular, pruefePost } from '#lib/server/pruefung.js';
import { kategorieHinzufuegen, kategorieNamen } from '#lib/server/kategorien.js';
import { naechsterStatus } from '#lib/config.js';
import { imTeam, mitgliederIds } from '#lib/server/konten.js';
import { mitMeldung, zurueckAdresse } from '#lib/adresse.js';
import { toastAusAdresse } from '#lib/toast.js';

// Rücksprung: ?zurueck=… in der Adresse (z. B. vom Dashboard), sonst ins Board
export async function load({ params, locals, url }) {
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
	return {
		post,
		zurueck: zurueckAdresse(url.searchParams.get('zurueck'), '/board'),
		toast: toastAusAdresse(url, [post])
	};
}

export const actions = {
	// Formular «Post einplanen» bzw. «Änderungen speichern»
	speichern: async ({ request, params, locals }) => {
		const { team } = imTeam(locals);
		const formData = await request.formData();
		const werte = leseFormular(formData);
		const namen = kategorieNamen(team);
		const kat = kategorieAusFormular(formData, namen);
		werte.kategorie = kat.kategorie;

		// Serverseitige Prüfung: bei Fehlern Formular mit den eingegebenen Werten wieder anzeigen
		let personen;
		let gespeichert;
		try {
			personen = await mitgliederIds(team.id);
			gespeichert = await postLaden(params.id, team.id);
		} catch (err) {
			console.error('Mitglieder laden fehlgeschlagen:', err);
			/** @type {import('#lib/server/pruefung.js').Fehler} */
			const fehler = { allgemein: 'Der Post konnte nicht gespeichert werden. Versuch es nochmals.' };
			return fail(500, { werte, fehler });
		}
		// Erlaubt: Kategorien des Teams, eine neue und die bisherige des Posts (auch wenn sie entfernt wurde)
		const erlaubt = [...namen, ...(kat.neu ? [kat.kategorie] : []), gespeichert?.kategorie ?? ''];
		const fehler = pruefePost(werte, personen, erlaubt);
		if (kat.fehler) fehler.kategorie = kat.fehler;
		if (Object.keys(fehler).length > 0) {
			return fail(400, { werte, neueKategorie: kat.eingetippt, fehler });
		}

		let gefunden;
		try {
			if (kat.neu) await kategorieHinzufuegen(team, kat.kategorie);
			gefunden = await postSpeichern(params.id, team.id, werte);
		} catch (err) {
			console.error('Post speichern fehlgeschlagen:', err);
			fehler.allgemein = 'Der Post konnte nicht gespeichert werden. Versuch es nochmals.';
			return fail(500, { werte, fehler });
		}
		if (!gefunden) {
			error(404, 'Diesen Post gibt es nicht.');
		}

		redirect(303, mitMeldung(zurueckAdresse(String(formData.get('zurueck') ?? ''), '/board'), { meldung: 'gespeichert' }));
	},

	// Knopf «Weiter zu …»: speichert alle Eingaben und setzt den Status eine Stufe weiter
	weiter: async ({ request, params, locals }) => {
		const { team } = imTeam(locals);
		const formData = await request.formData();
		const werte = leseFormular(formData);
		const namen = kategorieNamen(team);
		const kat = kategorieAusFormular(formData, namen);
		werte.kategorie = kat.kategorie;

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
		const erlaubt = [...namen, ...(kat.neu ? [kat.kategorie] : []), post.kategorie];
		const fehler = pruefePost(neu, personen, erlaubt);
		if (kat.fehler) fehler.kategorie = kat.fehler;
		if (Object.keys(fehler).length > 0) {
			return fail(400, { werte, neueKategorie: kat.eingetippt, fehler });
		}

		try {
			if (kat.neu) await kategorieHinzufuegen(team, kat.kategorie);
			await postSpeichern(params.id, team.id, neu);
		} catch (err) {
			console.error('Post speichern fehlgeschlagen:', err);
			fehler.allgemein = 'Der Status konnte nicht geändert werden. Versuch es nochmals.';
			return fail(500, { werte, fehler });
		}

		redirect(
			303,
			mitMeldung(zurueckAdresse(String(formData.get('zurueck') ?? ''), '/board'), {
				meldung: `status-${naechster.id}`,
				id: params.id,
				vorher: post.status
			})
		);
	},

	// Knopf «Löschen» (die Rückfrage passiert vorher im Browser)
	loeschen: async ({ request, params, locals }) => {
		const { team } = imTeam(locals);
		const zurueck = zurueckAdresse(String((await request.formData()).get('zurueck') ?? ''), '/board');
		try {
			await postLoeschen(params.id, team.id);
		} catch (err) {
			console.error('Post löschen fehlgeschlagen:', err);
			/** @type {import('#lib/server/pruefung.js').Fehler} */
			const fehler = { allgemein: 'Der Post konnte nicht gelöscht werden. Versuch es nochmals.' };
			return fail(500, { fehler });
		}
		redirect(303, mitMeldung(zurueck, { meldung: 'geloescht' }));
	}
};
