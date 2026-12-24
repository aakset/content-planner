// Tests für die serverseitige Prüfung der Formulare. Ausführen mit: npm test
import { describe, expect, test } from 'vitest';
import {
	bildTyp,
	kategorieAusFormular,
	leseFormular,
	pruefeBild,
	pruefeIdee,
	pruefeKategorieName,
	pruefeKonto,
	pruefePost,
	pruefeProfil
} from './pruefung.js';

/** Ein gültiger eingeplanter Post; einzelne Felder werden pro Test überschrieben. */
const gueltig = {
	titel: 'Chlausturnier: Anmeldung offen',
	kategorien: ['Event & Termin'],
	notiz: '',
	status: 'geplant',
	datum: '2026-12-04',
	uhrzeit: '17:00',
	zustaendig: 'lea',
	plattform: 'instagram'
};
/** IDs der Team-Mitglieder */
const team = ['lea', 'tim'];
/** Namen der Kategorien des Teams */
const kategorien = ['Event & Termin', 'Rückblick', 'Vereinsreise'];

describe('leseFormular', () => {
	test('entfernt Leerzeichen, fehlende Felder werden leer', () => {
		const formData = new FormData();
		formData.set('titel', '  Neue Idee  ');
		formData.set('kategorie', 'Fun');
		expect(leseFormular(formData)).toEqual({
			titel: 'Neue Idee',
			kategorien: ['Fun'],
			notiz: '',
			status: '',
			datum: '',
			uhrzeit: '',
			zustaendig: '',
			plattform: ''
		});
	});
});

describe('leseFormular: mehrere Kategorien', () => {
	test('liest alle angekreuzten Kategorien, ohne leere und doppelte', () => {
		const formData = new FormData();
		for (const name of ['Rückblick', ' Event & Termin ', '', 'Rückblick']) formData.append('kategorie', name);
		expect(leseFormular(formData).kategorien).toEqual(['Rückblick', 'Event & Termin']);
	});
});

describe('pruefeIdee', () => {
	test('gültige Idee: keine Fehler', () => {
		expect(pruefeIdee({ ...gueltig, status: 'idee' }, kategorien)).toEqual({});
	});
	test('leerer Titel, unbekannte Kategorie, zu lange Notiz', () => {
		expect(pruefeIdee({ ...gueltig, titel: '', kategorien: ['Sonstiges'], notiz: 'x'.repeat(501) }, kategorien)).toEqual({
			titel: 'Gib einen Titel ein.',
			kategorien: 'Wähle Kategorien aus der Liste.',
			notiz: 'Die Notiz darf höchstens 500 Zeichen lang sein.'
		});
	});
	test('Kategorien: mindestens 1, höchstens 3', () => {
		expect(pruefeIdee({ ...gueltig, kategorien: [] }, kategorien).kategorien).toBe('Wähle mindestens eine Kategorie.');
		expect(pruefeIdee({ ...gueltig, kategorien: ['Event & Termin', 'Rückblick', 'Vereinsreise'] }, kategorien)).toEqual({});
		expect(pruefeIdee({ ...gueltig, kategorien: [...kategorien, 'Fun'] }, [...kategorien, 'Fun']).kategorien).toBe(
			'Wähle höchstens 3 Kategorien.'
		);
	});
	test('Grenzen: 100 Zeichen Titel und 500 Zeichen Notiz sind erlaubt', () => {
		expect(pruefeIdee({ ...gueltig, titel: 'x'.repeat(100), notiz: 'x'.repeat(500) }, kategorien)).toEqual({});
		expect(pruefeIdee({ ...gueltig, titel: 'x'.repeat(101) }, kategorien).titel).toBe(
			'Der Titel darf höchstens 100 Zeichen lang sein.'
		);
	});
});

describe('pruefePost', () => {
	test('gültiger Post: keine Fehler', () => {
		expect(pruefePost(gueltig, team, kategorien)).toEqual({});
	});
	test('Idee: Datum, Uhrzeit, Zuständig und Plattform dürfen fehlen', () => {
		const idee = { ...gueltig, status: 'idee', datum: '', uhrzeit: '', zustaendig: '', plattform: '' };
		expect(pruefePost(idee, team, kategorien)).toEqual({});
	});
	test('ab «In Arbeit» sind die vier Felder Pflicht', () => {
		const leer = { ...gueltig, status: 'in_arbeit', datum: '', uhrzeit: '', zustaendig: '', plattform: '' };
		expect(pruefePost(leer, team, kategorien)).toEqual({
			datum: 'Wähle ein Datum.',
			uhrzeit: 'Wähle eine Uhrzeit.',
			zustaendig: 'Wähle, wer zuständig ist.',
			plattform: 'Wähle eine Plattform.'
		});
	});
	test('auch bei Ideen werden ausgefüllte Felder geprüft', () => {
		const fehler = pruefePost({ ...gueltig, status: 'idee', datum: '2026-02-31', uhrzeit: '25:00' }, team, kategorien);
		expect(fehler.datum).toBe('Wähle ein Datum.');
		expect(fehler.uhrzeit).toBe('Wähle eine Uhrzeit.');
	});
	test('Uhrzeit nur als HH:MM', () => {
		expect(pruefePost({ ...gueltig, uhrzeit: '9:00' }, team, kategorien).uhrzeit).toBe('Wähle eine Uhrzeit.');
		expect(pruefePost({ ...gueltig, uhrzeit: '23:59' }, team, kategorien)).toEqual({});
		expect(pruefePost({ ...gueltig, uhrzeit: '00:00' }, team, kategorien)).toEqual({});
	});
	test('zuständig kann nur ein Mitglied des eigenen Teams sein', () => {
		expect(pruefePost({ ...gueltig, zustaendig: 'oli' }, team, kategorien).zustaendig).toBe('Wähle, wer zuständig ist.');
	});
	test('unbekannter Status und unbekannte Plattform', () => {
		const fehler = pruefePost({ ...gueltig, status: 'archiviert', plattform: 'facebook' }, team, kategorien);
		expect(fehler.status).toBe('Wähle einen Status.');
		expect(fehler.plattform).toBe('Wähle eine Plattform.');
	});
});

describe('pruefeKonto', () => {
	const konto = { name: 'Lea Mustermann', email: 'lea@beispiel.ch', passwort: 'geheim123' };
	test('gültiges Konto: keine Fehler', () => {
		expect(pruefeKonto(konto)).toEqual({});
	});
	test('leerer Name, ungültige E-Mail, zu kurzes Passwort', () => {
		expect(pruefeKonto({ name: '', email: 'lea@beispiel', passwort: '1234567' })).toEqual({
			name: 'Gib deinen Namen ein.',
			email: 'Gib eine gültige E-Mail-Adresse ein.',
			passwort: 'Das Passwort muss mindestens 8 Zeichen lang sein.'
		});
	});
	test('Grenzen: Name 60 Zeichen, Passwort 8 Zeichen', () => {
		expect(pruefeKonto({ ...konto, name: 'x'.repeat(60), passwort: '12345678' })).toEqual({});
		expect(pruefeKonto({ ...konto, name: 'x'.repeat(61) }).name).toBe(
			'Der Name darf höchstens 60 Zeichen lang sein.'
		);
	});
	test('E-Mail mit Leerzeichen oder ohne @ ist ungültig', () => {
		expect(pruefeKonto({ ...konto, email: 'lea @beispiel.ch' }).email).toBeDefined();
		expect(pruefeKonto({ ...konto, email: 'lea.beispiel.ch' }).email).toBeDefined();
	});
});

describe('pruefeKategorieName', () => {
	test('gültiger neuer Name', () => {
		expect(pruefeKategorieName('Trainingslager', kategorien)).toBe('');
	});
	test('leer, zu lang, schon vorhanden (gross/klein egal)', () => {
		expect(pruefeKategorieName('', kategorien)).toBe('Gib einen Namen für die Kategorie ein.');
		expect(pruefeKategorieName('x'.repeat(31), kategorien)).toBe('Der Name darf höchstens 30 Zeichen lang sein.');
		expect(pruefeKategorieName('x'.repeat(30), kategorien)).toBe('');
		expect(pruefeKategorieName('rückblick', kategorien)).toBe('Diese Kategorie gibt es schon.');
	});
});

describe('kategorieAusFormular', () => {
	/** @param {Record<string, string>} felder */
	/** @param {Record<string, string | string[]>} felder */
	const formular = (felder) => {
		const formData = new FormData();
		for (const [k, v] of Object.entries(felder)) for (const wert of [v].flat()) formData.append(k, wert);
		return formData;
	};
	test('ohne neue Kategorie: die angekreuzten', () => {
		expect(kategorieAusFormular(formular({ kategorie: ['Rückblick', 'Event & Termin'] }), kategorien)).toEqual({
			kategorien: ['Rückblick', 'Event & Termin'],
			eingetippt: '',
			neu: '',
			fehler: ''
		});
	});
	test('neu eingetippt kommt dazu und wird angelegt', () => {
		expect(kategorieAusFormular(formular({ kategorie: 'Rückblick', neueKategorie: ' Trainingslager ' }), kategorien)).toEqual({
			kategorien: ['Rückblick', 'Trainingslager'],
			eingetippt: 'Trainingslager',
			neu: 'Trainingslager',
			fehler: ''
		});
	});
	test('eingetippt, aber schon vorhanden: die bestehende wird verwendet (nicht doppelt)', () => {
		expect(kategorieAusFormular(formular({ kategorie: 'Vereinsreise', neueKategorie: 'vereinsreise' }), kategorien)).toEqual({
			kategorien: ['Vereinsreise'],
			eingetippt: '',
			neu: '',
			fehler: ''
		});
	});
	test('zu langer Name: Fehler, nichts anlegen', () => {
		const ergebnis = kategorieAusFormular(formular({ neueKategorie: 'x'.repeat(31) }), kategorien);
		expect(ergebnis.neu).toBe('');
		expect(ergebnis.fehler).toBe('Der Name darf höchstens 30 Zeichen lang sein.');
	});
});

describe('pruefeProfil', () => {
	const profil = { name: 'Lea Muster', farbe: '#2C6FF7', rolle: 'Fotos und Reels' };

	test('gültiges Profil, Rolle darf leer sein', () => {
		expect(pruefeProfil(profil)).toEqual({});
		expect(pruefeProfil({ ...profil, rolle: '' })).toEqual({});
	});

	test('Name fehlt oder ist zu lang', () => {
		expect(pruefeProfil({ ...profil, name: '' }).name).toBe('Gib deinen Namen ein.');
		expect(pruefeProfil({ ...profil, name: 'x'.repeat(61) }).name).toMatch(/höchstens 60/);
	});

	test('Farbe nicht aus der Liste', () => {
		expect(pruefeProfil({ ...profil, farbe: '#000000' }).farbe).toBe('Wähle eine Farbe aus der Liste.');
	});

	test('Rolle zu lang', () => {
		expect(pruefeProfil({ ...profil, rolle: 'x'.repeat(41) }).rolle).toMatch(/höchstens 40/);
		expect(pruefeProfil({ ...profil, rolle: 'x'.repeat(40) })).toEqual({});
	});
});

describe('bildTyp und pruefeBild', () => {
	const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10]);
	const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0]);
	const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x45, 0x42, 0x50]);
	const text = new TextEncoder().encode('<svg onload="alert(1)">');

	test('erkennt JPG, PNG und WebP an den ersten Bytes', () => {
		expect(bildTyp(jpg)).toBe('image/jpeg');
		expect(bildTyp(png)).toBe('image/png');
		expect(bildTyp(webp)).toBe('image/webp');
	});

	test('andere Dateien (z. B. SVG mit Skript) werden abgelehnt', () => {
		expect(bildTyp(text)).toBe('');
		expect(pruefeBild(text).fehler).toBe('Wähle ein Bild im Format JPG, PNG oder WebP.');
	});

	test('leere Datei: zuerst ein Bild wählen', () => {
		expect(pruefeBild(new Uint8Array()).fehler).toBe('Wähle zuerst ein Bild aus.');
	});

	test('höchstens 300 KB', () => {
		const gross = new Uint8Array(300 * 1024 + 1);
		gross.set(jpg);
		expect(pruefeBild(gross).fehler).toMatch(/zu gross/);
		expect(pruefeBild(gross.subarray(0, 300 * 1024))).toEqual({ typ: 'image/jpeg', fehler: '' });
	});
});
