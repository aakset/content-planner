// Feste Werte der App an einem Ort.
// Teams und Personen stehen seit AP11 in der Datenbank (siehe src/lib/server/konten.js).

/**
 * Eine Person, wie sie Avatare und Auswahllisten brauchen (ein Konto ohne E-Mail und Team).
 * @typedef {object} Person
 * @property {string} id
 * @property {string} name
 * @property {string} initialen
 * @property {string} farbe  Hintergrundfarbe des Avatars
 */

/** Farben für Avatare; ein neues Konto bekommt zufällig eine davon. */
export const AVATAR_FARBEN = ['#F14D67', '#2C6FF7', '#67C553', '#8B5CF6', '#E59E40', '#0E9F8E'];

/**
 * Initialen aus dem Namen, z. B. «Lea Mustermann» → «LM», «Tim» → «T».
 * @param {string} name
 */
export function initialen(name) {
	return name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((teil) => teil[0]?.toUpperCase() ?? '')
		.join('');
}

/**
 * Sucht eine Person anhand ihrer ID in einer Liste (meist den Mitgliedern des eigenen Teams).
 * @param {string | null | undefined} id
 * @param {Person[] | undefined} personen
 * @returns {Person | undefined}
 */
export function findePerson(id, personen) {
	return personen?.find((p) => p.id === id);
}

export const PLATTFORMEN = [
	{ id: 'instagram', name: 'Instagram' },
	{ id: 'tiktok', name: 'TikTok' }
];

export const KATEGORIEN = ['Event', 'Mitglieder', 'Sponsoring', 'Fun', 'Werbung'];

/** Status in der Reihenfolge des Workflows. `spalte` ist der Titel der Spalte im Ideen-Board. */
export const STATUS = [
	{ id: 'idee', name: 'Idee', spalte: 'Ideen' },
	{ id: 'in_arbeit', name: 'In Arbeit', spalte: 'In Arbeit' },
	{ id: 'geplant', name: 'Geplant', spalte: 'Geplant' },
	{ id: 'veroeffentlicht', name: 'Veröffentlicht', spalte: 'Veröffentlicht' }
];

/**
 * Die nächste Stufe für den Knopf «Weiter zu …»: In Arbeit → Geplant → Veröffentlicht.
 * Ideen werden über «Einplanen» weitergeschaltet, nach «Veröffentlicht» kommt nichts mehr.
 * @param {string} status
 */
export function naechsterStatus(status) {
	if (status === 'idee') return undefined;
	const index = STATUS.findIndex((s) => s.id === status);
	return index === -1 ? undefined : STATUS[index + 1];
}

/** Status eingeplanter Posts: zwischen diesen Spalten lassen sich Karten im Board ziehen. */
export const STATUS_EINGEPLANT = STATUS.filter((s) => s.id !== 'idee');

/** Status, die beim Einplanen im Dashboard wählbar sind (wie im Mockup). */
export const STATUS_EINPLANEN = STATUS.filter((s) => s.id === 'in_arbeit' || s.id === 'geplant');
