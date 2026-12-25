// Text für den Toast unten auf der Seite.
// Nach einer Aktion leitet der Server auf eine Adresse wie /board?meldung=status-geplant&id=… weiter.
// Daraus entsteht hier der Toast, bei Bedarf mit «Rückgängig».

import { STATUS, STATUS_EINGEPLANT } from '#lib/config.js';
import { kurzDatum } from '#lib/datum.js';

/**
 * @typedef {object} Toast
 * @property {string} text
 * @property {'erfolg' | 'fehler'} art
 * @property {{ id: string, art: 'einplanen' | 'status', status: string, vorher?: string }} [rueckgaengig]
 *   Angaben für den Knopf «Rückgängig» (fehlt, wenn es nichts rückgängig zu machen gibt)
 */

/** Meldungen ohne «Rückgängig» */
/** @type {Record<string, string>} */
const EINFACH = {
	neu: 'Idee notiert.',
	gespeichert: 'Post gespeichert.',
	geloescht: 'Post gelöscht.',
	'zurueck-idee': 'Rückgängig gemacht: Die Idee ist wieder in der Ablage.',
	'team-erstellt': 'Team erstellt. Den Einladungscode findest du unter «Team & Einstellungen».',
	abgemeldet: 'Du bist abgemeldet.',
	'kategorie-hinzugefuegt': 'Kategorie hinzugefügt.',
	'kategorie-entfernt': 'Kategorie entfernt.',
	'profil-gespeichert': 'Profil gespeichert.',
	'bild-gespeichert': 'Profilbild gespeichert.',
	'bild-entfernt': 'Profilbild entfernt.'
};

/**
 * Liest `meldung` und `id` aus der Adresse und baut den Toast.
 * @param {URL} url
 * @param {import('#lib/server/posts.js').Post[]} posts  alle Posts (für Datum, Uhrzeit und aktuellen Status)
 * @param {string} [teamName]  für «Willkommen im Team …»
 * @returns {Toast | null}
 */
export function toastAusAdresse(url, posts, teamName = '') {
	const meldung = url.searchParams.get('meldung') ?? '';
	const post = posts.find((p) => p.id === url.searchParams.get('id'));

	if (EINFACH[meldung]) {
		return { text: EINFACH[meldung], art: 'erfolg' };
	}

	if (meldung === 'willkommen') {
		return { text: `Willkommen im Team ${teamName}.`, art: 'erfolg' };
	}

	if (meldung === 'rueckgaengig-fehler') {
		return { text: 'Das konnte nicht rückgängig gemacht werden. Versuch es nochmals.', art: 'fehler' };
	}

	if (meldung === 'eingeplant') {
		if (!post || post.status === 'idee') return { text: 'Post eingeplant.', art: 'erfolg' };
		return {
			text: `Post eingeplant für ${kurzDatum(post.datum)}, ${post.uhrzeit}`,
			art: 'erfolg',
			rueckgaengig: { id: post.id, art: 'einplanen', status: post.status }
		};
	}

	// «Weiter zu …» oder Ziehen im Board: meldung=status-geplant&id=…&vorher=in_arbeit
	const neuerStatus = STATUS.find((s) => meldung === `status-${s.id}`);
	if (neuerStatus) {
		const toast = { text: `Status geändert: ${neuerStatus.name}.`, art: /** @type {const} */ ('erfolg') };
		const vorher = url.searchParams.get('vorher') ?? '';
		// Rückgängig nur anbieten, solange der Post noch auf dem neuen Status steht
		if (post && post.status === neuerStatus.id && vorher !== post.status && STATUS_EINGEPLANT.some((s) => s.id === vorher)) {
			return { ...toast, rueckgaengig: { id: post.id, art: 'status', status: post.status, vorher } };
		}
		return toast;
	}

	if (meldung === 'zurueck-status' && post) {
		const status = STATUS.find((s) => s.id === post.status);
		return { text: `Status zurückgesetzt: ${status?.name ?? post.status}.`, art: 'erfolg' };
	}

	return null;
}
