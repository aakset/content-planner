import { ObjectId } from 'mongodb';
import { posts } from './db.js';

/**
 * Ein Post, wie ihn die Seiten bekommen (mit `id` als Text statt MongoDB-`_id`).
 * Datum, Uhrzeit, Zuständig und Plattform sind bei Ideen leer.
 * @typedef {object} Post
 * @property {string} id
 * @property {string} titel
 * @property {string[]} kategorien  1 bis 3 Namen
 * @property {string} notiz
 * @property {string} status  idee | in_arbeit | geplant | veroeffentlicht
 * @property {string} datum  JJJJ-MM-TT oder leer
 * @property {string} uhrzeit  HH:MM oder leer
 * @property {string} zustaendig  ID eines Kontos aus dem Team oder leer
 * @property {string} plattform  instagram | tiktok oder leer
 * @property {string} erstelltVon  ID des Kontos, das die Idee notiert hat
 * @property {Date} erstelltAm
 */

/**
 * Wandelt ein MongoDB-Dokument in einen Post für die Seiten um.
 * @param {import('mongodb').WithId<import('mongodb').Document>} doc
 * @returns {Post}
 */
function zuPost(doc) {
	return {
		id: doc._id.toString(),
		titel: doc.titel,
		// Posts von vor AP13 haben nur eine Kategorie (Feld `kategorie`)
		kategorien: doc.kategorien ?? (doc.kategorie ? [doc.kategorie] : []),
		notiz: doc.notiz ?? '',
		status: doc.status,
		datum: doc.datum ?? '',
		uhrzeit: doc.uhrzeit ?? '',
		zustaendig: doc.zustaendig ?? '',
		plattform: doc.plattform ?? '',
		erstelltVon: doc.erstelltVon,
		erstelltAm: doc.erstelltAm
	};
}

/**
 * Wandelt eine ID aus der Adresse in eine MongoDB-ObjectId um.
 * Gibt `null` zurück, wenn die ID kein gültiges Format hat.
 * @param {string} id
 */
function zuObjectId(id) {
	return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

// Jede Funktion bekommt die ID des eigenen Teams: Posts anderer Teams sind so nie lesbar
// oder änderbar, auch nicht mit einer fremden Post-ID in der Adresse.

/**
 * Alle Posts eines Teams, die neuesten zuerst.
 * @param {string} teamId
 * @returns {Promise<Post[]>}
 */
export async function allePosts(teamId) {
	const docs = await posts().find({ teamId }).sort({ erstelltAm: -1 }).toArray();
	return docs.map(zuPost);
}

/**
 * Ein einzelner Post des Teams oder `null`, wenn es ihn (im Team) nicht gibt.
 * @param {string} id
 * @param {string} teamId
 * @returns {Promise<Post | null>}
 */
export async function postLaden(id, teamId) {
	const _id = zuObjectId(id);
	if (!_id) return null;
	const doc = await posts().findOne({ _id, teamId });
	return doc ? zuPost(doc) : null;
}

/**
 * Speichert eine neue Idee (Status «idee», noch ohne Datum).
 * @param {{ titel: string, kategorien: string[], notiz: string, erstelltVon: string, teamId: string }} idee
 * @returns {Promise<string>} die ID der neuen Idee
 */
export async function ideeErstellen(idee) {
	const ergebnis = await posts().insertOne({
		titel: idee.titel,
		kategorien: idee.kategorien,
		notiz: idee.notiz,
		status: 'idee',
		erstelltVon: idee.erstelltVon,
		teamId: idee.teamId,
		erstelltAm: new Date()
	});
	return ergebnis.insertedId.toString();
}

/**
 * Ändert einen bestehenden Post des Teams (Einplanen oder Bearbeiten).
 * @param {string} id
 * @param {string} teamId
 * @param {import('./pruefung.js').PostWerte} werte  bereits geprüfte Werte
 * @returns {Promise<boolean>} `false`, wenn es den Post (im Team) nicht gibt
 */
export async function postSpeichern(id, teamId, werte) {
	const _id = zuObjectId(id);
	if (!_id) return false;
	const ergebnis = await posts().updateOne(
		{ _id, teamId },
		{
			$set: {
				titel: werte.titel,
				kategorien: werte.kategorien,
				notiz: werte.notiz,
				status: werte.status,
				datum: werte.datum,
				uhrzeit: werte.uhrzeit,
				zustaendig: werte.zustaendig,
				plattform: werte.plattform
			},
			$unset: { kategorie: '' } // altes Feld (eine Kategorie) aufräumen
		}
	);
	return ergebnis.matchedCount === 1;
}

/**
 * Ändert nur den Status eines Posts des Teams («Weiter zu …», Ziehen, «Rückgängig»).
 * @param {string} id
 * @param {string} teamId
 * @param {string} status  bereits geprüfter Status
 * @returns {Promise<boolean>} `false`, wenn es den Post (im Team) nicht gibt
 */
export async function statusSetzen(id, teamId, status) {
	const _id = zuObjectId(id);
	if (!_id) return false;
	const ergebnis = await posts().updateOne({ _id, teamId }, { $set: { status } });
	return ergebnis.matchedCount === 1;
}

/**
 * Löscht einen Post des Teams endgültig.
 * @param {string} id
 * @param {string} teamId
 */
export async function postLoeschen(id, teamId) {
	const _id = zuObjectId(id);
	if (!_id) return;
	await posts().deleteOne({ _id, teamId });
}
