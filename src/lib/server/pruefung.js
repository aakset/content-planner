// Serverseitige Prüfung der Formulare «Idee notieren» und «Post einplanen/bearbeiten».
import { KATEGORIE_MAX, KATEGORIEN_PRO_POST, PLATTFORMEN, STATUS } from '#lib/config.js';

/**
 * Alle Felder eines Posts, wie sie aus dem Formular kommen (Text, Kategorien als Liste).
 * @typedef {object} PostWerte
 * @property {string} titel
 * @property {string[]} kategorien  1 bis 3 Namen (seit AP13)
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
		kategorien: kategorienAusFeld(formData),
		notiz: text('notiz'),
		status: text('status'),
		datum: text('datum'),
		uhrzeit: text('uhrzeit'),
		zustaendig: text('zustaendig'),
		plattform: text('plattform')
	};
}

/**
 * Die angekreuzten Kategorien (Feld «kategorie», mehrfach), ohne leere und doppelte.
 * @param {FormData} formData
 * @returns {string[]}
 */
function kategorienAusFeld(formData) {
	const namen = formData.getAll('kategorie').map((wert) => String(wert).trim());
	return [...new Set(namen.filter((name) => name !== ''))];
}

/**
 * Prüft Titel, Kategorien und Notiz (gilt für Ideen und Posts).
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
	if (werte.kategorien.length === 0) {
		fehler.kategorien = 'Wähle mindestens eine Kategorie.';
	} else if (werte.kategorien.length > KATEGORIEN_PRO_POST) {
		fehler.kategorien = `Wähle höchstens ${KATEGORIEN_PRO_POST} Kategorien.`;
	} else if (!werte.kategorien.every((name) => kategorien.includes(name))) {
		fehler.kategorien = 'Wähle Kategorien aus der Liste.';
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
 * Kategorien aus einem Formular: die angekreuzten und eine neu eingetippte («+ Neue Kategorie»).
 * Die eingetippte kommt dazu; gibt es sie schon (gross/klein egal), wird die bestehende verwendet.
 * @param {FormData} formData
 * @param {string[]} vorhandene  Namen der Kategorien des Teams
 * @returns {{ kategorien: string[], eingetippt: string, neu: string, fehler: string }}
 *   `neu`: Name, der beim Speichern im Team angelegt werden muss (sonst leer);
 *   `fehler`: Meldung zum eingetippten Namen
 */
export function kategorieAusFormular(formData, vorhandene) {
	const gewaehlt = kategorienAusFeld(formData);
	const eingetippt = String(formData.get('neueKategorie') ?? '').trim();
	if (eingetippt === '') return { kategorien: gewaehlt, eingetippt, neu: '', fehler: '' };

	/** @param {string} name */
	const dazu = (name) => (gewaehlt.includes(name) ? gewaehlt : [...gewaehlt, name]);
	const bestehend = vorhandene.find((k) => k.toLowerCase() === eingetippt.toLowerCase());
	if (bestehend) return { kategorien: dazu(bestehend), eingetippt: '', neu: '', fehler: '' };

	const fehler = pruefeKategorieName(eingetippt, vorhandene);
	return { kategorien: dazu(eingetippt), eingetippt, neu: fehler === '' ? eingetippt : '', fehler };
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
