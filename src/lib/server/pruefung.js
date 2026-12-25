// Serverseitige Prüfung der Formulare «Idee notieren» und «Post einplanen/bearbeiten».
import { AVATAR_FARBEN, BILD_MAX_KB, KATEGORIE_MAX, KATEGORIEN_PRO_POST, PLATTFORMEN, ROLLE_MAX, STATUS } from '#lib/config.js';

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
	const nameMeldung = pruefeName(name);
	if (nameMeldung) fehler.name = nameMeldung;
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		fehler.email = 'Gib eine gültige E-Mail-Adresse ein.';
	}
	if (passwort.length < 8) {
		fehler.passwort = 'Das Passwort muss mindestens 8 Zeichen lang sein.';
	}
	return fehler;
}

/**
 * Name einer Person (Registrierung und Profil); leer, wenn alles stimmt.
 * @param {string} name
 */
function pruefeName(name) {
	if (name === '') return 'Gib deinen Namen ein.';
	if (name.length > 60) return 'Der Name darf höchstens 60 Zeichen lang sein.';
	return '';
}

/**
 * Prüft das Profil (seit AP13): Name wie bei der Registrierung, Farbe aus der Liste, Rolle optional.
 * @param {{ name: string, farbe: string, rolle: string }} angaben
 * @returns {Partial<Record<'name' | 'farbe' | 'rolle', string>>}
 */
export function pruefeProfil({ name, farbe, rolle }) {
	/** @type {Partial<Record<'name' | 'farbe' | 'rolle', string>>} */
	const fehler = {};
	const nameMeldung = pruefeName(name);
	if (nameMeldung) fehler.name = nameMeldung;
	if (!AVATAR_FARBEN.includes(farbe)) {
		fehler.farbe = 'Wähle eine Farbe aus der Liste.';
	}
	if (rolle.length > ROLLE_MAX) {
		fehler.rolle = `Die Rolle darf höchstens ${ROLLE_MAX} Zeichen lang sein.`;
	}
	return fehler;
}

/**
 * Bildformat anhand der ersten Bytes der Datei (nicht anhand der Angabe des Browsers,
 * die man fälschen kann). Leer, wenn es kein JPG, PNG oder WebP ist.
 * @param {Uint8Array} bytes
 * @returns {'image/jpeg' | 'image/png' | 'image/webp' | ''}
 */
export function bildTyp(bytes) {
	/** @param {number[]} folge  @param {number} [ab] */
	const beginnt = (folge, ab = 0) => folge.every((wert, i) => bytes[ab + i] === wert);
	if (beginnt([0xff, 0xd8, 0xff])) return 'image/jpeg';
	if (beginnt([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'image/png';
	// WebP: «RIFF», 4 Bytes Länge, «WEBP»
	if (beginnt([0x52, 0x49, 0x46, 0x46]) && beginnt([0x57, 0x45, 0x42, 0x50], 8)) return 'image/webp';
	return '';
}

/**
 * Prüft ein hochgeladenes Profilbild: vorhanden, nicht zu gross, JPG/PNG/WebP.
 * @param {Uint8Array} bytes
 * @returns {{ typ: string, fehler: string }}
 */
export function pruefeBild(bytes) {
	if (bytes.length === 0) return { typ: '', fehler: 'Wähle zuerst ein Bild aus.' };
	if (bytes.length > BILD_MAX_KB * 1024) {
		return { typ: '', fehler: `Das Bild ist zu gross (höchstens ${BILD_MAX_KB} KB). Wähl ein kleineres Bild.` };
	}
	const typ = bildTyp(bytes);
	if (typ === '') return { typ: '', fehler: 'Wähle ein Bild im Format JPG, PNG oder WebP.' };
	return { typ, fehler: '' };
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
