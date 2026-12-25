// Konten, Teams und Sitzungen (Login).
import { randomBytes, randomInt } from 'node:crypto';
import { error } from '@sveltejs/kit';
import { Binary, ObjectId } from 'mongodb';
import { benutzer, sitzungen, teams } from './db.js';
import { passwortHash, passwortPruefen } from './passwort.js';
import { AVATAR_FARBEN, initialen } from '#lib/config.js';

/** Wie lange eine Anmeldung gilt. */
export const SITZUNG_TAGE = 30;

/**
 * Ein Konto, wie es die Seiten sehen (ohne Passwort-Hash).
 * @typedef {object} Konto
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} initialen
 * @property {string} farbe
 * @property {string} rolle  «Rolle im Team», frei gewählt, z. B. «Fotos» (seit AP13, kann leer sein)
 * @property {string} bild  Stand des Profilbilds (Zeitpunkt des Hochladens), leer ohne Bild
 * @property {string} teamId  leer, solange die Person keinem Team angehört
 */

/**
 * Ein Team, wie es die Seiten sehen.
 * @typedef {object} Team
 * @property {string} id
 * @property {string} name
 * @property {string} code  Einladungscode, z. B. «TV-22390»
 * @property {string} adminId
 * @property {{ name: string, farbe: string }[]} kategorien  vom Team selbst hinzugefügte Kategorien
 */

/**
 * @param {import('mongodb').WithId<import('mongodb').Document>} doc
 * @returns {Konto}
 */
function zuKonto(doc) {
	return {
		id: doc._id.toString(),
		name: doc.name,
		email: doc.email,
		initialen: initialen(doc.name),
		farbe: doc.farbe,
		rolle: doc.rolle ?? '',
		bild: doc.bildStand ? String(doc.bildStand) : '',
		teamId: doc.teamId ?? ''
	};
}

/** Beim Laden von Konten das Bild weglassen (es wird nur über /profilbild/[id] geladen). */
const OHNE_BILD = { projection: { bild: 0 } };

/**
 * @param {import('mongodb').WithId<import('mongodb').Document>} doc
 * @returns {Team}
 */
function zuTeam(doc) {
	return { id: doc._id.toString(), name: doc.name, code: doc.code, adminId: doc.adminId, kategorien: doc.kategorien ?? [] };
}

/** @param {string} id */
function zuObjectId(id) {
	return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

/**
 * Neues Konto. Gibt `null` zurück, wenn es die E-Mail-Adresse schon gibt.
 * @param {{ name: string, email: string, passwort: string }} angaben  bereits geprüft, E-Mail klein geschrieben
 * @returns {Promise<Konto | null>}
 */
export async function kontoErstellen({ name, email, passwort }) {
	if (await benutzer().findOne({ email })) return null;
	const doc = {
		name,
		email,
		passwortHash: await passwortHash(passwort),
		teamId: '',
		farbe: AVATAR_FARBEN[randomInt(AVATAR_FARBEN.length)],
		erstelltAm: new Date()
	};
	const ergebnis = await benutzer().insertOne(doc);
	return zuKonto({ _id: ergebnis.insertedId, ...doc });
}

/**
 * Login: Konto zu E-Mail und Passwort oder `null`, wenn eines davon nicht stimmt.
 * @param {string} email
 * @param {string} passwort
 * @returns {Promise<Konto | null>}
 */
export async function kontoPruefen(email, passwort) {
	const doc = await benutzer().findOne({ email }, OHNE_BILD);
	if (!doc || !(await passwortPruefen(passwort, doc.passwortHash))) return null;
	return zuKonto(doc);
}

/**
 * Neue Sitzung nach dem Login; der zurückgegebene Schlüssel kommt ins Cookie.
 * @param {string} kontoId
 */
export async function sitzungErstellen(kontoId) {
	const token = randomBytes(32).toString('hex');
	const ablauf = new Date(Date.now() + SITZUNG_TAGE * 24 * 60 * 60 * 1000);
	await sitzungen().insertOne({ token, benutzerId: kontoId, ablauf });
	return token;
}

/**
 * Konto und Team zum Schlüssel aus dem Cookie, oder `null` (unbekannt oder abgelaufen).
 * @param {string} token
 * @returns {Promise<{ konto: Konto, team: Team | null } | null>}
 */
export async function sitzungLaden(token) {
	const sitzung = await sitzungen().findOne({ token, ablauf: { $gt: new Date() } });
	const _id = sitzung ? zuObjectId(sitzung.benutzerId) : null;
	const doc = _id ? await benutzer().findOne({ _id }, OHNE_BILD) : null;
	if (!doc) return null;
	const konto = zuKonto(doc);
	return { konto, team: konto.teamId ? await teamLaden(konto.teamId) : null };
}

/** @param {string} token */
export async function sitzungLoeschen(token) {
	await sitzungen().deleteOne({ token });
}

/**
 * @param {string} id
 * @returns {Promise<Team | null>}
 */
export async function teamLaden(id) {
	const _id = zuObjectId(id);
	const doc = _id ? await teams().findOne({ _id }) : null;
	return doc ? zuTeam(doc) : null;
}

/**
 * Einladungscode wie im Mockup: zwei Buchstaben aus dem Teamnamen und fünf Ziffern, z. B. «TV-22390».
 * @param {string} name
 */
async function neuerCode(name) {
	const buchstaben = name.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 2).padEnd(2, 'X');
	for (;;) {
		const code = `${buchstaben}-${randomInt(10000, 100000)}`;
		if (!(await teams().findOne({ code }))) return code;
	}
}

/**
 * Neues Team; wer es erstellt, ist Admin und gleich Mitglied.
 * @param {string} name  bereits geprüft
 * @param {string} kontoId
 * @returns {Promise<Team>}
 */
export async function teamErstellen(name, kontoId) {
	const doc = { name, code: await neuerCode(name), adminId: kontoId, erstelltAm: new Date() };
	const ergebnis = await teams().insertOne(doc);
	const teamId = ergebnis.insertedId.toString();
	await benutzer().updateOne({ _id: new ObjectId(kontoId) }, { $set: { teamId } });
	return zuTeam({ _id: ergebnis.insertedId, ...doc });
}

/**
 * Mit Einladungscode beitreten. Gibt `null` zurück, wenn es den Code nicht gibt.
 * @param {string} code  gross geschrieben
 * @param {string} kontoId
 * @returns {Promise<Team | null>}
 */
export async function teamBeitreten(code, kontoId) {
	const doc = await teams().findOne({ code });
	if (!doc) return null;
	await benutzer().updateOne({ _id: new ObjectId(kontoId) }, { $set: { teamId: doc._id.toString() } });
	return zuTeam(doc);
}

/**
 * Alle Mitglieder eines Teams, alphabetisch.
 * @param {string} teamId
 * @returns {Promise<Konto[]>}
 */
export async function teamMitglieder(teamId) {
	const docs = await benutzer().find({ teamId }, OHNE_BILD).sort({ name: 1 }).toArray();
	return docs.map(zuKonto);
}

/**
 * Angemeldetes Konto und Team für Seiten und Actions. hooks.server.js lässt nur Angemeldete
 * mit Team durch; die Prüfung hier sichert das zusätzlich ab (und hilft den Typen).
 * @param {App.Locals} locals
 */
export function imTeam(locals) {
	if (!locals.konto || !locals.team) error(401, 'Bitte melde dich an.');
	return { konto: locals.konto, team: locals.team };
}

/**
 * IDs der Team-Mitglieder (für die Prüfung von «Zuständig»).
 * @param {string} teamId
 */
export async function mitgliederIds(teamId) {
	return (await teamMitglieder(teamId)).map((m) => m.id);
}

/**
 * Profil speichern: Name, Avatar-Farbe und Rolle im Team (seit AP13).
 * @param {string} kontoId
 * @param {{ name: string, farbe: string, rolle: string }} profil  bereits geprüft
 */
export async function profilSpeichern(kontoId, { name, farbe, rolle }) {
	await benutzer().updateOne({ _id: new ObjectId(kontoId) }, { $set: { name, farbe, rolle } });
}

/**
 * Profilbild speichern (im Browser schon verkleinert, auf dem Server geprüft).
 * `bildStand` ändert sich bei jedem Hochladen, damit der Browser das neue Bild lädt.
 * @param {string} kontoId
 * @param {Uint8Array} bytes
 * @param {string} typ  z. B. «image/jpeg»
 */
export async function bildSpeichern(kontoId, bytes, typ) {
	await benutzer().updateOne(
		{ _id: new ObjectId(kontoId) },
		{ $set: { bild: new Binary(bytes), bildTyp: typ, bildStand: Date.now() } }
	);
}

/** @param {string} kontoId */
export async function bildEntfernen(kontoId) {
	await benutzer().updateOne({ _id: new ObjectId(kontoId) }, { $unset: { bild: '', bildTyp: '', bildStand: '' } });
}

/**
 * Profilbild einer Person, aber nur, wenn sie im angegebenen Team ist (sonst `null`).
 * @param {string} kontoId
 * @param {string} teamId  Team der Person, die das Bild ansehen will
 * @returns {Promise<{ bytes: Uint8Array, typ: string } | null>}
 */
export async function bildLaden(kontoId, teamId) {
	const _id = zuObjectId(kontoId);
	const doc = _id ? await benutzer().findOne({ _id, teamId }, { projection: { bild: 1, bildTyp: 1 } }) : null;
	if (!doc?.bild) return null;
	return { bytes: doc.bild.read(0, doc.bild.length()), typ: doc.bildTyp };
}

/**
 * Setzt das Sitzungs-Cookie nach dem Login oder der Registrierung.
 * httpOnly: JavaScript im Browser kann es nicht lesen; sameSite «lax»: wird von fremden Seiten
 * aus nicht mitgeschickt. «secure» setzt SvelteKit ausser auf localhost automatisch.
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {string} token
 */
export function sitzungsCookieSetzen(cookies, token) {
	cookies.set('sitzung', token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		maxAge: SITZUNG_TAGE * 24 * 60 * 60
	});
}
