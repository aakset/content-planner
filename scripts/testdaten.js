// Demo-Team «TV Musterhausen» mit vier Testkonten und Beispielposts neu anlegen.
//
// Aufruf:  npm run testdaten   (liest DB_URI und TESTDATEN_PASSWORT aus .env)
//
// - Das Demo-Team (Code TV-22390) behält seine ID; seine Posts werden durch die Beispielposts
//   der aktuellen Woche ersetzt, die vier Demo-Konten bekommen das Passwort aus .env.
// - Gelöscht werden: Testkonten der KI (E-Mail endet auf @test.invalid) samt ihren Teams und
//   Posts sowie alte Posts ohne Team (aus der Zeit vor dem Login, AP1–AP10).
// - Andere Teams und Konten bleiben unberührt.
// - Legt ausserdem die Indizes an (E-Mail und Code eindeutig, abgelaufene Sitzungen löschen).
//
// Vor jeder Testperson der Evaluation ausführen, damit alle mit denselben Daten starten.

import { MongoClient } from 'mongodb';
import { passwortHash } from '../src/lib/server/passwort.js';
import { heuteText, montagDerWoche, tageVerschieben } from '../src/lib/datum.js';

const { DB_URI, TESTDATEN_PASSWORT } = process.env;
if (!DB_URI) {
	console.error('DB_URI fehlt in .env.');
	process.exit(1);
}
if (!TESTDATEN_PASSWORT || TESTDATEN_PASSWORT.length < 8) {
	console.error('TESTDATEN_PASSWORT fehlt in .env oder hat weniger als 8 Zeichen.');
	process.exit(1);
}

const DEMO_CODE = 'TV-22390';
const DEMO_TEAM = 'TV Musterhausen';
const PERSONEN = {
	lea: { name: 'Lea Mustermann', email: 'lea@musterhausen.test', farbe: '#F14D67', rolle: 'Vorstand, Planung' },
	tim: { name: 'Tim Keller', email: 'tim@musterhausen.test', farbe: '#2C6FF7', rolle: 'Videos und TikTok' },
	sara: { name: 'Sara Brunner', email: 'sara@musterhausen.test', farbe: '#67C553', rolle: 'Fotos' },
	oli: { name: 'Oli Meier', email: 'oli@musterhausen.test', farbe: '#8B5CF6', rolle: 'Texte' }
};

const client = new MongoClient(DB_URI, { serverSelectionTimeoutMS: 10000 });

try {
	const db = client.db('content_planner');
	const benutzer = db.collection('benutzer');
	const teams = db.collection('teams');
	const posts = db.collection('posts');
	const sitzungen = db.collection('sitzungen');

	// Indizes (mehrfaches Anlegen schadet nicht)
	await benutzer.createIndex({ email: 1 }, { unique: true });
	await teams.createIndex({ code: 1 }, { unique: true });
	await sitzungen.createIndex({ token: 1 }, { unique: true });
	await sitzungen.createIndex({ ablauf: 1 }, { expireAfterSeconds: 0 });

	// 1. Testkonten der KI mit ihren Teams, Posts und Sitzungen entfernen
	const testkonten = await benutzer.find({ email: /@test\.invalid$/ }).toArray();
	const testkontoIds = testkonten.map((k) => k._id.toString());
	const testteams = await teams.find({ adminId: { $in: testkontoIds }, code: { $ne: DEMO_CODE } }).toArray();
	const testteamIds = testteams.map((t) => t._id.toString());
	const geloeschtePosts = await posts.deleteMany({ teamId: { $in: testteamIds } });
	await teams.deleteMany({ _id: { $in: testteams.map((t) => t._id) } });
	await sitzungen.deleteMany({ benutzerId: { $in: testkontoIds } });
	await benutzer.deleteMany({ _id: { $in: testkonten.map((k) => k._id) } });

	// 2. Alte Posts ohne Team (vor AP11) entfernen
	const altePosts = await posts.deleteMany({ teamId: { $exists: false } });

	// 2b. Posts mit nur einer Kategorie (vor AP13) auf eine Liste umstellen: kategorie → kategorien
	const umgestellt = await posts.updateMany({ kategorie: { $exists: true }, kategorien: { $exists: false } }, [
		{ $set: { kategorien: ['$kategorie'] } },
		{ $unset: 'kategorie' }
	]);

	// 3. Demo-Team suchen oder anlegen (die ID bleibt gleich, beigetretene Konten bleiben drin)
	let team = await teams.findOne({ code: DEMO_CODE });
	if (!team) {
		const neu = { name: DEMO_TEAM, code: DEMO_CODE, adminId: '', erstelltAm: new Date() };
		const ergebnis = await teams.insertOne(neu);
		team = { _id: ergebnis.insertedId, ...neu };
	}
	const teamId = team._id.toString();

	// 4. Demo-Konten anlegen bzw. zurücksetzen (Name, Farbe, Rolle, Passwort, Team; ein hochgeladenes Profilbild wird entfernt)
	/** @type {Record<string, string>} */
	const ids = {};
	for (const [schluessel, person] of Object.entries(PERSONEN)) {
		const passwort = await passwortHash(TESTDATEN_PASSWORT);
		const ergebnis = await benutzer.findOneAndUpdate(
			{ email: person.email },
			{
				$set: { name: person.name, farbe: person.farbe, rolle: person.rolle, passwortHash: passwort, teamId },
				$unset: { bild: '', bildTyp: '', bildStand: '' },
				$setOnInsert: { email: person.email, erstelltAm: new Date() }
			},
			{ upsert: true, returnDocument: 'after' }
		);
		ids[schluessel] = String(ergebnis?._id);
	}
	// Eigene Kategorien des Demo-Teams zurücksetzen (es gelten wieder nur die Standard-Kategorien)
	await teams.updateOne({ _id: team._id }, { $set: { name: DEMO_TEAM, adminId: ids.lea, kategorien: [] } });

	// 5. Beispielposts der aktuellen Woche (Daten relativ zum Montag, damit die Demo immer passt)
	//    und ein vergessener Post vom Samstag davor (zeigt «Noch nicht veröffentlicht?»)
	await posts.deleteMany({ teamId });
	const montag = montagDerWoche(heuteText());
	const tag = (/** @type {number} */ n) => tageVerschieben(montag, n);
	const jetzt = Date.now();
	const vor = (/** @type {number} */ minuten) => new Date(jetzt - minuten * 60 * 1000);
	const eingeplant = (/** @type {Record<string, unknown>} */ p) => ({ notiz: '', teamId, ...p });

	await posts.insertMany([
		eingeplant({ titel: 'Spielbericht vom Samstag', kategorien: ['Rückblick', 'Erfolg & Jubiläum'], notiz: 'Resultat und 3 Fotos vom Match.', status: 'geplant', datum: tag(-2), uhrzeit: '20:00', zustaendig: ids.sara, plattform: 'instagram', erstelltVon: ids.sara, erstelltAm: vor(12000) }),
		eingeplant({ titel: 'Rückblick Herbstlauf', kategorien: ['Rückblick', 'Event & Termin'], notiz: 'Fotos von Sara, 5 Bilder als Karussell.', status: 'veroeffentlicht', datum: tag(0), uhrzeit: '19:00', zustaendig: ids.oli, plattform: 'instagram', erstelltVon: ids.sara, erstelltAm: vor(9000) }),
		eingeplant({ titel: 'Neue Trainingszeiten im Winter', kategorien: ['Ankündigung'], notiz: 'Halle ab Januar dienstags erst ab 19 Uhr.', status: 'in_arbeit', datum: tag(3), uhrzeit: '18:00', zustaendig: ids.sara, plattform: 'instagram', erstelltVon: ids.lea, erstelltAm: vor(8000) }),
		eingeplant({ titel: 'Chlausturnier: Anmeldung offen', kategorien: ['Event & Termin', 'Ankündigung'], notiz: 'Link zur Anmeldung in die Bio.', status: 'geplant', datum: tag(4), uhrzeit: '17:00', zustaendig: ids.lea, plattform: 'instagram', erstelltVon: ids.lea, erstelltAm: vor(7000) }),
		eingeplant({ titel: 'Trainings-Challenge', kategorien: ['Trend & Challenge', 'Tipps & Wissen', 'Behind the Scenes'], status: 'geplant', datum: tag(5), uhrzeit: '12:00', zustaendig: ids.tim, plattform: 'tiktok', erstelltVon: ids.tim, erstelltAm: vor(6000) }),
		{ titel: 'Danke an unseren Sponsor', kategorien: ['Sponsoring & Partner'], notiz: 'Neue Trikots, Foto mit dem ganzen Team.', status: 'idee', erstelltVon: ids.tim, teamId, erstelltAm: vor(3000) },
		{ titel: 'Blick hinter die Kulissen im Training', kategorien: ['Behind the Scenes'], notiz: '', status: 'idee', erstelltVon: ids.sara, teamId, erstelltAm: vor(2000) },
		{ titel: 'Mitglied des Monats vorstellen', kategorien: ['Team & Mitglieder'], notiz: 'Kurzinterview mit 3 Fragen.', status: 'idee', erstelltVon: ids.lea, teamId, erstelltAm: vor(1000) }
	]);

	console.log(`Demo-Team «${DEMO_TEAM}» (Code ${DEMO_CODE}) bereit: 4 Konten, 8 Beispielposts (7 in der Woche ab ${montag}, 1 vergessener vom Samstag davor).`);
	console.log('Anmelden z. B. mit lea@musterhausen.test und dem Passwort aus TESTDATEN_PASSWORT.');
	console.log(`Umgestellt auf mehrere Kategorien: ${umgestellt.modifiedCount} Posts.`);
	console.log(`Entfernt: ${testkonten.length} Testkonten der KI (${testteams.length} Teams, ${geloeschtePosts.deletedCount} Posts), ${altePosts.deletedCount} alte Posts ohne Team.`);
} catch (err) {
	console.error('Testdaten konnten nicht angelegt werden:', err instanceof Error ? err.message : err);
	if (String(err).includes('querySrv')) {
		console.error('Hinweis: Der DNS-Server dieses Netzwerks (z. B. Handy-Hotspot) findet die Atlas-Adresse nicht. Versuch es in einem anderen WLAN.');
	}
	process.exitCode = 1;
} finally {
	await client.close();
}
