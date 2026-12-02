// Feste Werte der App an einem Ort.
// Solange es kein Login und keine Teams gibt, sind Team und Personen hier fest eingetragen.

/**
 * @typedef {object} Person
 * @property {string} id
 * @property {string} name
 * @property {string} initialen
 * @property {string} farbe  Hintergrundfarbe des Avatars
 */

export const TEAM_NAME = 'TV Musterhausen';

/** @type {Person[]} */
export const PERSONEN = [
	{ id: 'lea', name: 'Lea Mustermann', initialen: 'LM', farbe: '#F14D67' },
	{ id: 'tim', name: 'Tim', initialen: 'T', farbe: '#2C6FF7' },
	{ id: 'sara', name: 'Sara', initialen: 'S', farbe: '#67C553' },
	{ id: 'oli', name: 'Oli', initialen: 'O', farbe: '#8B5CF6' }
];

/** Die fest eingestellte Person (ersetzt später das Login). */
export const AKTUELLE_PERSON = PERSONEN[0];

/**
 * Sucht eine Person anhand ihrer ID.
 * @param {string | null | undefined} id
 * @returns {Person | undefined}
 */
export function findePerson(id) {
	return PERSONEN.find((p) => p.id === id);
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

/**
 * Die Stufe davor für «Rückgängig» nach «Weiter zu …»: Veröffentlicht → Geplant → In Arbeit.
 * Zurück zur Idee geht es nur über «Rückgängig» nach dem Einplanen.
 * @param {string} status
 */
export function vorherigerStatus(status) {
	const index = STATUS.findIndex((s) => s.id === status);
	return index > 1 ? STATUS[index - 1] : undefined;
}

/** Status, die beim Einplanen im Dashboard wählbar sind (wie im Mockup). */
export const STATUS_EINPLANEN = STATUS.filter((s) => s.id === 'in_arbeit' || s.id === 'geplant');
