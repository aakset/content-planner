import { fail, redirect } from '@sveltejs/kit';
import { ideeErstellen } from '#lib/server/posts.js';
import { kategorieAusFormular, leseFormular, pruefeIdee } from '#lib/server/pruefung.js';
import { kategorieHinzufuegen, kategorieNamen } from '#lib/server/kategorien.js';
import { imTeam } from '#lib/server/konten.js';
import { mitMeldung, zurueckAdresse } from '#lib/adresse.js';

export const actions = {
	// Wird beim Absenden des Formulars auf dem Server ausgeführt.
	default: async ({ request, locals }) => {
		const { konto, team } = imTeam(locals);
		const formData = await request.formData();
		const werte = leseFormular(formData);

		// Kategorien: angekreuzt und/oder neu eingetippt («+ Neue Kategorie»)
		const namen = kategorieNamen(team);
		const kat = kategorieAusFormular(formData, namen);
		werte.kategorien = kat.kategorien;

		// Serverseitige Prüfung: bei Fehlern Formular mit den eingegebenen Werten wieder anzeigen
		const fehler = pruefeIdee(werte, kat.neu ? [...namen, kat.neu] : namen);
		if (kat.fehler) fehler.kategorien = kat.fehler;
		if (Object.keys(fehler).length > 0) {
			return fail(400, { werte, neueKategorie: kat.eingetippt, fehler });
		}

		try {
			if (kat.neu) await kategorieHinzufuegen(team, kat.neu);
			await ideeErstellen({
				titel: werte.titel,
				kategorien: werte.kategorien,
				notiz: werte.notiz,
				erstelltVon: konto.id,
				teamId: team.id
			});
		} catch (err) {
			console.error('Idee speichern fehlgeschlagen:', err);
			fehler.allgemein = 'Die Idee konnte nicht gespeichert werden. Versuch es nochmals.';
			return fail(500, { werte, neueKategorie: kat.eingetippt, fehler });
		}

		// Erfolg: zurück auf die Seite, von der aus notiert wurde (ohne Angabe: Board), mit «Idee notiert.»
		redirect(303, mitMeldung(zurueckAdresse(String(formData.get('zurueck') ?? ''), '/board'), { meldung: 'neu' }));
	}
};
