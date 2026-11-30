import { error } from '@sveltejs/kit';
import { allePosts } from '#lib/server/posts.js';
import { AKTUELLE_PERSON } from '#lib/config.js';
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
// Welche Woche angezeigt wird, steht in der Adresse: /?woche=2026-12-07 (irgendein Tag der Woche).
export async function load({ url }) {
	let posts;
	try {
		posts = await allePosts();
	} catch (err) {
		console.error('Dashboard laden fehlgeschlagen:', err);
		error(503, 'Das Dashboard konnte nicht geladen werden. Versuch es später nochmals.');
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
		gruss: `${gruss()}, ${AKTUELLE_PERSON.name.split(' ')[0]}`,
		zahlen: {
			geplant: anzahlDieseWoche('geplant'),
			inArbeit: anzahlDieseWoche('in_arbeit'),
			ideen: ideen.length
		},
		woche: {
			titel: wochenTitel(montag),
			vorher: tageVerschieben(montag, -7),
			nachher: tageVerschieben(montag, 7),
			istAktuell: montag === aktuellerMontag
		},
		tage,
		neuesteIdeen: ideen.slice(0, 3) // kommen schon neueste zuerst aus der DB
	};
}
