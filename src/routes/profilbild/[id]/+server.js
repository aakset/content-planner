import { error } from '@sveltejs/kit';
import { bildLaden, imTeam } from '#lib/server/konten.js';

// Profilbild einer Person, nur für Mitglieder desselben Teams (seit AP13).
// Die Adresse enthält den Stand (?v=…); ein neues Bild hat eine neue Adresse,
// darum darf der Browser das Bild lange zwischenspeichern.
export async function GET({ params, locals }) {
	const { team } = imTeam(locals);

	let bild;
	try {
		bild = await bildLaden(params.id, team.id);
	} catch (err) {
		console.error('Profilbild laden fehlgeschlagen:', err);
		error(503, 'Das Bild konnte nicht geladen werden.');
	}
	if (!bild) error(404, 'Kein Profilbild gefunden.');

	return new Response(new Uint8Array(bild.bytes), {
		headers: {
			'content-type': bild.typ,
			'cache-control': 'private, max-age=31536000',
			'x-content-type-options': 'nosniff'
		}
	});
}
