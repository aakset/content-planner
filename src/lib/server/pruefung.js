// Serverseitige Prüfung der Formulare «Idee notieren» und «Post einplanen/bearbeiten».
import { KATEGORIE_MAX, PLATTFORMEN, STATUS } from '#lib/config.js';

/**
 * Alle Felder eines Posts, wie sie aus dem Formular kommen (immer Text).
 * @typedef {object} PostWerte
 * @property {string} titel
 * @property {string} kategorie
 * @property {string} notiz
 * @property {string} status
 * @property {string} datum     JJJJ-MM-TT oder leer
 * @property {string} uhrzeit   HH:MM oder leer
 * @property {string} zustaendig
 * @property {string} plattform
 */

/**
 * Fehlermeldungen pro Feld; `allgemein` für Fehler, die zu keinem Feld gehören.
 * @typedef {Partial<Record<keyof PostWerte | 'allgemein', string>>} Fehler
 */

/**
 * Liest die Felder aus dem Formular. Fehlende Felder werden zu leerem Text.
 * @param {FormData} formData
 * @returns {PostWerte}
 */
export function leseFormular(formData) {
	/** @param {string} name */
	const text = (name) => String(formData.get(name) ?? '').trim();
	return {
		titel: text('titel'),
		kategorie: text('kategorie'),
		notiz: text('notiz'),
		status: text('status'),
		datum: text('datum'),
		uhrzeit: text('uhrzeit'),
		zustaendig: text('zustaendig'),
		plattform: text('plattform')
	};
}

/**
 * Prüft Titel, Kategorie und Notiz (gilt für Ideen und Posts).
 * @param {PostWerte} werte
 * @param {string[]} kategorien  Namen der Kategorien, die gewählt werden dürfen (die des Teams)
 * @returns {Fehler}
 */
export function pruefeIdee(werte, kategorien) {
	/** @type {Fehler} */
	const fehler = {};
	if (werte.titel === '') {
		fehler.titel = 'Gib einen Titel ein.';
	} else if (werte.titel.length > 100) {
		fehler.titel = 'Der Titel darf höchstens 100 Zeichen lang sein.';
	}
	if (!kategorien.includes(werte.kategorie)) {
		fehler.kategorie = 'Wähle eine Kategorie.';
	}
	if (werte.notiz.length > 500) {
		fehler.notiz = 'Die Notiz darf höchstens 500 Zeichen lang sein.';
	}
	return fehler;
}

/**
 * Prüft einen ganzen Post. Ab Status «In Arbeit» sind Datum, Uhrzeit,
 * Zuständig und Plattform Pflicht; bei «Idee» dürfen sie leer sein.
 * @param {PostWerte} werte
 * @param {string[]} personen  IDs der Team-Mitglieder (nur sie können zuständig sein)
 * @param {string[]} kategorien  Namen der erlaubten Kategorien
 * @returns {Fehler}
 */
export function pruefePost(werte, personen, kategorien) {
	const fehler = pruefeIdee(werte, kategorien);
	const pflicht = werte.status !== 'idee';

	if (!STATUS.some((s) => s.id === werte.status)) {
		fehler.status = 'Wähle einen Status.';
	}
	if ((pflicht || werte.datum) && !istDatum(werte.datum)) {
		fehler.datum = 'Wähle ein Datum.';
	}
	if ((pflicht || werte.uhrzeit) && !/^([01]\d|2[0-3]):[0-5]\d$/.test(werte.uhrzeit)) {
		fehler.uhrzeit = 'Wähle eine Uhrzeit.';
	}
	if ((pflicht || werte.zustaendig) && !personen.includes(werte.zustaendig)) {
		fehler.zustaendig = 'Wähle, wer zuständig ist.';
	}
	if ((pflicht || werte.plattform) && !PLATTFORMEN.some((p) => p.id === werte.plattform)) {
		fehler.plattform = 'Wähle eine Plattform.';
	}
	return fehler;
}

/**
 * Ist der Text ein gültiges Datum im Format JJJJ-MM-TT (z. B. kein 31. Februar)?
 * @param {string} text
 */
function istDatum(text) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
	const [jahr, monat, tag] = text.split('-').map(Number);
	const d = new Date(Date.UTC(jahr, monat - 1, tag));
	return d.getUTCFullYear() === jahr && d.getUTCMonth() === monat - 1 && d.getUTCDate() === tag;
}

/**
 * Fehlermeldungen für Registrieren und Login, pro Feld.
 * @typedef {Partial<Record<'name' | 'email' | 'passwort' | 'allgemein', string>>} KontoFehler
 */

/**
 * Prüft die Angaben beim Registrieren.
 * @param {{ name: string, email: string, passwort: string }} angaben
 * @returns {KontoFehler}
 */
export function pruefeKonto({ name, email, passwort }) {
	/** @type {KontoFehler} */
	const fehler = {};
	if (name === '') {
		fehler.name = 'Gib deinen Namen ein.';
	} else if (name.length > 60) {
		fehler.name = 'Der Name darf höchstens 60 Zeichen lang sein.';
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		fehler.email = 'Gib eine gültige E-Mail-Adresse ein.';
	}
	if (passwort.length < 8) {
		fehler.passwort = 'Das Passwort muss mindestens 8 Zeichen lang sein.';
	}
	return fehler;
}

/**
 * Kategorie aus einem Formular: die gewählte oder eine neu eingetippte («+ Neue Kategorie»).
 * Gibt es die eingetippte schon (gross/klein egal), wird die bestehende verwendet.
 * @param {FormData} formData
 * @param {string[]} vorhandene  Namen der Kategorien des Teams
 * @returns {{ kategorie: string, eingetippt: string, neu: boolean, fehler: string }}
 *   `neu`: muss beim Speichern im Team angelegt werden; `fehler`: Meldung zum eingetippten Namen
 */
export function kategorieAusFormular(formData, vorhandene) {
	const gewaehlt = String(formData.get('kategorie') ?? '').trim();
	const eingetippt = String(formData.get('neueKategorie') ?? '').trim();
	if (eingetippt === '') return { kategorie: gewaehlt, eingetippt, neu: false, fehler: '' };

	const bestehend = vorhandene.find((k) => k.toLowerCase() === eingetippt.toLowerCase());
	if (bestehend) return { kategorie: bestehend, eingetippt: '', neu: false, fehler: '' };

	const fehler = pruefeKategorieName(eingetippt, vorhandene);
	return { kategorie: eingetippt, eingetippt, neu: fehler === '', fehler };
}

/**
 * Prüft den Namen einer neuen Kategorie.
 * @param {string} name  ohne Leerzeichen am Rand
 * @param {string[]} vorhandene  Namen der Kategorien, die es im Team schon gibt
 * @returns {string} Fehlermeldung oder leer, wenn alles stimmt
 */
export function pruefeKategorieName(name, vorhandene) {
	if (name === '') return 'Gib einen Namen für die Kategorie ein.';
	if (name.length > KATEGORIE_MAX) return `Der Name darf höchstens ${KATEGORIE_MAX} Zeichen lang sein.`;
	if (vorhandene.some((k) => k.toLowerCase() === name.toLowerCase())) return 'Diese Kategorie gibt es schon.';
	return '';
}
