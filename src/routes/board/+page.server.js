import { error, fail, redirect } from '@sveltejs/kit';
import { allePosts, postLaden, statusSetzen } from '#lib/server/posts.js';
import { pruefePost } from '#lib/server/pruefung.js';
import { naechsterStatus, STATUS } from '#lib/config.js';
import { toastAusAdresse } from '#lib/toast.js';

const STATUS_FEHLER = 'Der Status konnte nicht geändert werden. Versuch es nochmals.';

export async function load({ url }) {
	let posts;
	try {
		posts = await allePosts();
	} catch (err) {
		console.error('Board laden fehlgeschlagen:', err);
		error(503, 'Das Board konnte nicht geladen werden. Versuch es später nochmals.');
	}

	// Eine Spalte pro Status, in der Reihenfolge des Workflows.
	// Ideen: neueste zuerst (so kommen sie aus der DB). Übrige: nach Datum und Uhrzeit.
	const spalten = STATUS.map((status) => {
		const inSpalte = posts.filter((post) => post.status === status.id);
		if (status.id !== 'idee') {
			inSpalte.sort((a, b) => `${a.datum} ${a.uhrzeit}`.localeCompare(`${b.datum} ${b.uhrzeit}`));
		}
		return { id: status.id, titel: status.spalte, posts: inSpalte };
	});

	// Toast nach dem Speichern, Löschen oder Weiterschalten (?meldung=… in der Adresse)
	return { spalten, toast: toastAusAdresse(url, posts) };
}

export const actions = {
	// Knopf «Weiter zu …» auf einer Karte: Status eine Stufe weiter
	weiter: async ({ request }) => {
		const id = String((await request.formData()).get('id') ?? '');

		let post;
		try {
			post = await postLaden(id);
		} catch (err) {
			console.error('Post laden fehlgeschlagen:', err);
			return fail(500, { fehler: STATUS_FEHLER });
		}

		const naechster = post ? naechsterStatus(post.status) : undefined;
		if (!post || !naechster) {
			return fail(400, { fehler: STATUS_FEHLER });
		}

		// Sicherheitshalber: ab «In Arbeit» müssen Datum, Uhrzeit, Person und Plattform stimmen
		const fehler = pruefePost({ ...post, status: naechster.id });
		if (Object.keys(fehler).length > 0) {
			return fail(400, { fehler: STATUS_FEHLER });
		}

		try {
			await statusSetzen(id, naechster.id);
		} catch (err) {
			console.error('Status ändern fehlgeschlagen:', err);
			return fail(500, { fehler: STATUS_FEHLER });
		}

		redirect(303, `/board?meldung=status-${naechster.id}&id=${id}`);
	}
};
