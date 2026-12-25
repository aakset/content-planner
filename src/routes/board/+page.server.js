import { error, fail, redirect } from '@sveltejs/kit';
import { allePosts, postLaden, statusSetzen } from '#lib/server/posts.js';
import { pruefePost } from '#lib/server/pruefung.js';
import { imTeam, mitgliederIds } from '#lib/server/konten.js';
import { naechsterStatus, STATUS, STATUS_EINGEPLANT } from '#lib/config.js';
import { toastAusAdresse } from '#lib/toast.js';
import { heuteText } from '#lib/datum.js';

const STATUS_FEHLER = 'Der Status konnte nicht geändert werden. Versuch es nochmals.';

export async function load({ url, locals }) {
	const { team } = imTeam(locals);
	let posts;
	try {
		posts = await allePosts(team.id);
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
	// heute: für die Markierung vergessener Posts auf den Karten
	return { spalten, heute: heuteText(), toast: toastAusAdresse(url, posts, team.name) };
}

export const actions = {
	// Knopf «Weiter zu …» auf einer Karte: Status eine Stufe weiter
	weiter: async ({ request, locals }) => {
		const { team } = imTeam(locals);
		const id = String((await request.formData()).get('id') ?? '');

		let post;
		let personen;
		try {
			post = await postLaden(id, team.id);
			personen = await mitgliederIds(team.id);
		} catch (err) {
			console.error('Post laden fehlgeschlagen:', err);
			return fail(500, { fehler: STATUS_FEHLER });
		}

		const naechster = post ? naechsterStatus(post.status) : undefined;
		if (!post || !naechster) {
			return fail(400, { fehler: STATUS_FEHLER });
		}

		// Sicherheitshalber: ab «In Arbeit» müssen Datum, Uhrzeit, Person und Plattform stimmen
		const fehler = pruefePost({ ...post, status: naechster.id }, personen, post.kategorien);
		if (Object.keys(fehler).length > 0) {
			return fail(400, { fehler: STATUS_FEHLER });
		}

		try {
			await statusSetzen(id, team.id, naechster.id);
		} catch (err) {
			console.error('Status ändern fehlgeschlagen:', err);
			return fail(500, { fehler: STATUS_FEHLER });
		}

		redirect(303, `/board?meldung=status-${naechster.id}&id=${id}&vorher=${post.status}`);
	},

	// Karte per Drag & Drop in eine andere Spalte gezogen (In Arbeit, Geplant, Veröffentlicht)
	status: async ({ request, locals }) => {
		const { team } = imTeam(locals);
		const formData = await request.formData();
		const id = String(formData.get('id') ?? '');
		const ziel = String(formData.get('status') ?? '');

		let post;
		let personen;
		try {
			post = await postLaden(id, team.id);
			personen = await mitgliederIds(team.id);
		} catch (err) {
			console.error('Post laden fehlgeschlagen:', err);
			return fail(500, { fehler: STATUS_FEHLER });
		}

		// Nur zwischen den Spalten eingeplanter Posts; Ideen werden über «Einplanen» eingeplant
		const erlaubt = (/** @type {string} */ status) => STATUS_EINGEPLANT.some((s) => s.id === status);
		if (!post || !erlaubt(post.status) || !erlaubt(ziel)) {
			return fail(400, { fehler: STATUS_FEHLER });
		}
		if (post.status === ziel) {
			redirect(303, '/board'); // in dieselbe Spalte gezogen: nichts zu tun
		}

		const fehler = pruefePost({ ...post, status: ziel }, personen, post.kategorien);
		if (Object.keys(fehler).length > 0) {
			return fail(400, { fehler: STATUS_FEHLER });
		}

		try {
			await statusSetzen(id, team.id, ziel);
		} catch (err) {
			console.error('Status ändern fehlgeschlagen:', err);
			return fail(500, { fehler: STATUS_FEHLER });
		}

		redirect(303, `/board?meldung=status-${ziel}&id=${id}&vorher=${post.status}`);
	}
};
