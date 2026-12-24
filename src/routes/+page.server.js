import { error, fail, redirect } from '@sveltejs/kit';
import { allePosts, postLaden, postSpeichern, statusSetzen } from '#lib/server/posts.js';
import { leseFormular, pruefePost } from '#lib/server/pruefung.js';
import { imTeam, mitgliederIds } from '#lib/server/konten.js';
import { kategorieNamen } from '#lib/server/kategorien.js';
import { STATUS_EINGEPLANT, STATUS_EINPLANEN, istVergessen } from '#lib/config.js';
import { toastAusAdresse } from '#lib/toast.js';
import { mitMeldung, zurueckAdresse } from '#lib/adresse.js';
import {
	gruss,
	heuteText,
	istDatumText,
	montagDerWoche,
	tageDerWoche,
	tageVerschieben,
	wochenTitel
} from '#lib/datum.js';

// Dashboard: Begrüssung mit Zahlen, Wochenraster und Ideen-Ablage.
// Die Adresse bestimmt, was zu sehen ist:
//   /?woche=2026-12-07   welche Woche (irgendein Tag der Woche)
//   /?einplanen=<id>     Panel «Post einplanen» für diese Idee an Stelle der Ablage
//   /?meldung=…&id=…     Toast nach einer Aktion (siehe toast.js)
export async function load({ url, locals }) {
	const { konto, team } = imTeam(locals);
	let posts;
	try {
		posts = await allePosts(team.id);
	} catch (err) {
		console.error('Dashboard laden fehlgeschlagen:', err);
		error(503, 'Der Wochenplan konnte nicht geladen werden. Versuch es später nochmals.');
	}

	const heute = heuteText();
	const aktuellerMontag = montagDerWoche(heute);

	// Ohne oder mit ungültiger Angabe: aktuelle Woche
	const gewaehlt = url.searchParams.get('woche') ?? '';
	const montag = istDatumText(gewaehlt) ? montagDerWoche(gewaehlt) : aktuellerMontag;

	// Ideen gehören in die Ablage, nicht ins Raster (sie haben meist kein Datum)
	const ideen = posts.filter((post) => post.status === 'idee');
	const eingeplant = posts.filter((post) => post.status !== 'idee');

	const tage = tageDerWoche(montag).map((tag) => ({
		...tag,
		heute: tag.datum === heute,
		posts: eingeplant
			.filter((post) => post.datum === tag.datum)
			.sort((a, b) => a.uhrzeit.localeCompare(b.uhrzeit))
	}));

	// Zahlen für die Begrüssung: immer die aktuelle Woche, auch beim Blättern
	const tageDieseWoche = tageDerWoche(aktuellerMontag).map((tag) => tag.datum);
	/** @param {string} status */
	const anzahlDieseWoche = (status) =>
		eingeplant.filter((post) => post.status === status && tageDieseWoche.includes(post.datum)).length;

	return {
		gruss: `${gruss()}, ${konto.name.split(' ')[0]}`,
		zahlen: {
			geplant: anzahlDieseWoche('geplant'),
			inArbeit: anzahlDieseWoche('in_arbeit'),
			ideen: ideen.length,
			// auch aus früheren Wochen, damit nichts unbemerkt liegen bleibt
			vergessen: eingeplant.filter((post) => istVergessen(post, heute)).length
		},
		heute, // für die Markierung vergessener Posts auf den Karten
		woche: {
			montag,
			titel: wochenTitel(montag),
			vorher: tageVerschieben(montag, -7),
			nachher: tageVerschieben(montag, 7),
			istAktuell: montag === aktuellerMontag
		},
		tage,
		neuesteIdeen: ideen.slice(0, 3), // kommen schon neueste zuerst aus der DB
		// Nur Ideen lassen sich einplanen; eine unbekannte ID schliesst das Panel einfach
		einplanen: ideen.find((idee) => idee.id === url.searchParams.get('einplanen')) ?? null,
		// Für «Erste Schritte»: Gibt es schon eine Idee bzw. einen eingeplanten Post?
		ersteSchritte: {
			idee: posts.length > 0,
			eingeplant: eingeplant.length > 0,
			ersteIdee: ideen[0]?.id ?? null
		},
		toast: toastAusAdresse(url, posts, team.name)
	};
}

const ALLGEMEINER_FEHLER = 'Der Post konnte nicht eingeplant werden. Versuch es nochmals.';

export const actions = {
	// Panel «Post einplanen»: aus einer Idee wird ein Post mit Datum, Uhrzeit, Person und Plattform
	einplanen: async ({ request, locals }) => {
		const { team } = imTeam(locals);
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		const eingabe = leseFormular(formData);

		let idee;
		let personen;
		try {
			idee = await postLaden(id, team.id);
			personen = await mitgliederIds(team.id);
		} catch (err) {
			console.error('Idee laden fehlgeschlagen:', err);
			return fail(500, { id, werte: eingabe, fehler: { allgemein: ALLGEMEINER_FEHLER } });
		}
		if (!idee || idee.status !== 'idee') {
			return fail(400, { id, werte: eingabe, fehler: { allgemein: ALLGEMEINER_FEHLER } });
		}

		// Kategorie und Notiz stehen nicht im Panel: die gespeicherten Werte der Idee behalten
		const werte = { ...eingabe, kategorien: idee.kategorien, notiz: idee.notiz };
		const fehler = pruefePost(werte, personen, [...kategorieNamen(team), ...idee.kategorien]);
		// Im Panel sind nur «In Arbeit» und «Geplant» wählbar
		if (!STATUS_EINPLANEN.some((s) => s.id === werte.status)) {
			fehler.status = 'Wähle einen Status.';
		}
		if (Object.keys(fehler).length > 0) {
			return fail(400, { id, werte, fehler });
		}

		try {
			await postSpeichern(id, team.id, werte);
		} catch (err) {
			console.error('Einplanen fehlgeschlagen:', err);
			return fail(500, { id, werte, fehler: { allgemein: ALLGEMEINER_FEHLER } });
		}

		// In die Woche des gewählten Datums, damit man den Post gleich sieht
		redirect(303, `/?woche=${werte.datum}&meldung=eingeplant&id=${id}`);
	},

	// Knopf «Rückgängig» im Toast (kommt vom Dashboard oder vom Board)
	rueckgaengig: async ({ request, locals }) => {
		const { team } = imTeam(locals);
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		const art = String(formData.get('art') ?? '');
		const erwartet = String(formData.get('status') ?? '');
		const vorher = String(formData.get('vorher') ?? '');
		const zurueck = String(formData.get('zurueck') ?? '/');

		// Nur Adressen innerhalb der App (verhindert Weiterleitungen auf fremde Seiten)
		const ziel = zurueckAdresse(zurueck, '/');

		let meldung = 'rueckgaengig-fehler';
		try {
			const post = await postLaden(id, team.id);
			// Nur zurücksetzen, wenn der Post noch so dasteht wie nach der Aktion (sonst nicht doppelt)
			if (post && post.status === erwartet) {
				if (art === 'einplanen' && STATUS_EINPLANEN.some((s) => s.id === post.status)) {
					await postSpeichern(id, team.id, {
						...post,
						status: 'idee',
						datum: '',
						uhrzeit: '',
						zustaendig: '',
						plattform: ''
					});
					meldung = 'zurueck-idee';
				} else if (art === 'status' && vorher !== post.status && STATUS_EINGEPLANT.some((s) => s.id === vorher)) {
					// Zurück auf den Status vor «Weiter zu …» bzw. vor dem Ziehen (nie zurück zur Idee)
					await statusSetzen(id, team.id, vorher);
					meldung = 'zurueck-status';
				}
			}
		} catch (err) {
			console.error('Rückgängig fehlgeschlagen:', err);
		}

		redirect(303, mitMeldung(ziel, { meldung, id }));
	}
};
