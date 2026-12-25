// Feste Werte der App an einem Ort.
// Teams und Personen stehen seit AP11 in der Datenbank (siehe src/lib/server/konten.js).

/**
 * Eine Person, wie sie Avatare und Auswahllisten brauchen (ein Konto ohne E-Mail und Team).
 * @typedef {object} Person
 * @property {string} id
 * @property {string} name
 * @property {string} initialen
 * @property {string} farbe  Hintergrundfarbe des Avatars
 * @property {string} [bild]  Stand des Profilbilds (für die Adresse), leer ohne Bild (seit AP13)
 */

/** Farben für Avatare; ein neues Konto bekommt zufällig eine davon. */
export const AVATAR_FARBEN = ['#F14D67', '#2C6FF7', '#67C553', '#8B5CF6', '#E59E40', '#0E9F8E'];
/** Namen der Avatar-Farben (gleiche Reihenfolge), für Screenreader im Profil. */
export const AVATAR_FARB_NAMEN = ['Rot', 'Blau', 'Grün', 'Violett', 'Orange', 'Petrol'];

/** Profil (seit AP13): höchstens so viele Zeichen für «Rolle im Team». */
export const ROLLE_MAX = 40;
/** Profilbild: Seitenlänge nach dem Verkleinern im Browser und grösste erlaubte Datei. */
export const BILD_PIXEL = 256;
export const BILD_MAX_KB = 300;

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

/**
 * Eine Kategorie mit Farbe (für das Etikett auf den Karten).
 * `eigen`: vom Team selbst hinzugefügt (kann der Admin wieder entfernen).
 * @typedef {{ name: string, farbe: string, eigen?: boolean }} Kategorie
 */

/** @type {Kategorie[]} Standard-Kategorien, die jedes Team hat */
export const STANDARD_KATEGORIEN = [
	{ name: 'Event & Termin', farbe: '#E5484D' },
	{ name: 'Ankündigung', farbe: '#F76808' },
	{ name: 'Rückblick', farbe: '#8E4EC6' },
	{ name: 'Behind the Scenes', farbe: '#12A594' },
	{ name: 'Team & Mitglieder', farbe: '#3E63DD' },
	{ name: 'Sponsoring & Partner', farbe: '#B08800' },
	{ name: 'Gewinnspiel', farbe: '#D6409F' },
	{ name: 'Umfrage & Frage', farbe: '#0091FF' },
	{ name: 'Tipps & Wissen', farbe: '#30A46C' },
	{ name: 'Trend & Challenge', farbe: '#E93D82' },
	{ name: 'Humor & Meme', farbe: '#F5A524' },
	{ name: 'Motivation & Zitat', farbe: '#6E56CF' },
	{ name: 'Feiertag & Saison', farbe: '#AD7F58' },
	{ name: 'Erfolg & Jubiläum', farbe: '#5B8C00' },
	{ name: 'Angebot & Werbung', farbe: '#0E7490' },
	{ name: 'Community & Fans', farbe: '#5C6B7A' }
];

/** Farben für selbst hinzugefügte Kategorien, der Reihe nach vergeben. */
export const EIGENE_FARBEN = ['#0F766E', '#9D174D', '#1D4ED8', '#B45309', '#6D28D9', '#15803D', '#BE123C', '#0369A1'];

/** Farbe für Kategorien, die es nicht (mehr) gibt, z. B. nach dem Entfernen. */
export const FARBE_UNBEKANNT = '#9EA2A9';

/** Höchstlänge eines Kategorienamens */
export const KATEGORIE_MAX = 30;

/** Höchstens so viele Kategorien pro Idee bzw. Post (Wunsch aus der Evaluation, I-5). */
export const KATEGORIEN_PRO_POST = 3;

/**
 * Alle Kategorien eines Teams: zuerst die Standard-Kategorien, dann die eigenen.
 * @param {{ name: string, farbe: string }[] | undefined} eigene
 * @returns {Kategorie[]}
 */
export function alleKategorien(eigene) {
	return [...STANDARD_KATEGORIEN, ...(eigene ?? []).map((k) => ({ ...k, eigen: true }))];
}

/**
 * Kategorie zum Namen; unbekannte Namen (z. B. entfernt oder aus alten Daten) werden grau angezeigt.
 * @param {string} name
 * @param {Kategorie[] | undefined} liste
 * @returns {Kategorie}
 */
export function findeKategorie(name, liste) {
	return liste?.find((k) => k.name === name) ?? { name, farbe: FARBE_UNBEKANNT };
}

/**
 * Farbe für die nächste eigene Kategorie: die erste, die noch keine eigene Kategorie hat;
 * sind alle vergeben, wieder der Reihe nach.
 * @param {{ name: string, farbe: string }[] | undefined} eigene
 */
export function naechsteFarbe(eigene) {
	const vergeben = (eigene ?? []).map((k) => k.farbe);
	return (
		EIGENE_FARBEN.find((farbe) => !vergeben.includes(farbe)) ??
		EIGENE_FARBEN[vergeben.length % EIGENE_FARBEN.length]
	);
}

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

/**
 * Vergessener Post (seit AP13, User Journey Schritt 4): Der Tag ist vorbei, aber der Post
 * steht noch auf «In Arbeit» oder «Geplant». Heute zählt noch nicht als vorbei.
 * @param {{ status: string, datum: string }} post
 * @param {string} heute  «JJJJ-MM-TT» in Schweizer Zeit
 */
export function istVergessen(post, heute) {
	return (post.status === 'in_arbeit' || post.status === 'geplant') && post.datum !== '' && post.datum < heute;
}

/** Status, die beim Einplanen im Dashboard wählbar sind (wie im Mockup). */
export const STATUS_EINPLANEN = STATUS.filter((s) => s.id === 'in_arbeit' || s.id === 'geplant');
