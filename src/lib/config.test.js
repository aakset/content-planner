// Tests für die festen Werte und kleinen Hilfsfunktionen. Ausführen mit: npm test
import { describe, expect, test } from 'vitest';
import {
	alleKategorien,
	EIGENE_FARBEN,
	FARBE_UNBEKANNT,
	findeKategorie,
	findePerson,
	initialen,
	istVergessen,
	naechsteFarbe,
	naechsterStatus,
	STANDARD_KATEGORIEN,
	STATUS_EINGEPLANT,
	STATUS_EINPLANEN
} from './config.js';

describe('naechsterStatus («Weiter zu …»)', () => {
	test('In Arbeit → Geplant → Veröffentlicht', () => {
		expect(naechsterStatus('in_arbeit')?.id).toBe('geplant');
		expect(naechsterStatus('geplant')?.id).toBe('veroeffentlicht');
	});
	test('Ideen werden eingeplant, nach «Veröffentlicht» kommt nichts', () => {
		expect(naechsterStatus('idee')).toBeUndefined();
		expect(naechsterStatus('veroeffentlicht')).toBeUndefined();
		expect(naechsterStatus('unbekannt')).toBeUndefined();
	});
});

describe('Status-Listen', () => {
	test('Panel bietet nur In Arbeit und Geplant an', () => {
		expect(STATUS_EINPLANEN.map((s) => s.id)).toEqual(['in_arbeit', 'geplant']);
	});
	test('Drag & Drop zwischen den drei Spalten eingeplanter Posts', () => {
		expect(STATUS_EINGEPLANT.map((s) => s.id)).toEqual(['in_arbeit', 'geplant', 'veroeffentlicht']);
	});
});

describe('initialen', () => {
	test('erste Buchstaben der ersten zwei Wörter, gross', () => {
		expect(initialen('Lea Mustermann')).toBe('LM');
		expect(initialen('tim')).toBe('T');
		expect(initialen('  Anna  Maria Muster ')).toBe('AM');
	});
});

describe('findePerson', () => {
	const personen = [
		{ id: 'a1', name: 'Lea Mustermann', initialen: 'LM', farbe: '#F14D67' },
		{ id: 'b2', name: 'Tim Keller', initialen: 'TK', farbe: '#2C6FF7' }
	];
	test('findet die Person mit der ID', () => {
		expect(findePerson('b2', personen)?.name).toBe('Tim Keller');
	});
	test('unbekannte oder leere ID, fehlende Liste', () => {
		expect(findePerson('x', personen)).toBeUndefined();
		expect(findePerson('', personen)).toBeUndefined();
		expect(findePerson('a1', undefined)).toBeUndefined();
	});
});

describe('Kategorien', () => {
	const eigene = [{ name: 'Vereinsreise', farbe: '#0F766E' }];
	test('16 Standard-Kategorien, jede mit Farbe, keine doppelt', () => {
		expect(STANDARD_KATEGORIEN).toHaveLength(16);
		expect(new Set(STANDARD_KATEGORIEN.map((k) => k.name)).size).toBe(16);
		expect(STANDARD_KATEGORIEN.every((k) => /^#[0-9A-F]{6}$/i.test(k.farbe))).toBe(true);
	});
	test('alle Kategorien: Standard zuerst, eigene markiert', () => {
		const liste = alleKategorien(eigene);
		expect(liste).toHaveLength(17);
		expect(liste[16]).toEqual({ name: 'Vereinsreise', farbe: '#0F766E', eigen: true });
		expect(alleKategorien(undefined)).toHaveLength(16);
	});
	test('unbekannte Kategorie wird grau angezeigt', () => {
		expect(findeKategorie('Rückblick', alleKategorien(eigene)).farbe).toBe('#8E4EC6');
		expect(findeKategorie('Event', alleKategorien(eigene))).toEqual({ name: 'Event', farbe: FARBE_UNBEKANNT });
	});
	test('Farben für eigene Kategorien: die erste freie, dann von vorne', () => {
		expect(naechsteFarbe([])).toBe(EIGENE_FARBEN[0]);
		expect(naechsteFarbe(eigene)).toBe(EIGENE_FARBEN[1]);
		expect(naechsteFarbe(EIGENE_FARBEN.map((farbe, i) => ({ name: `K${i}`, farbe })))).toBe(EIGENE_FARBEN[0]);
	});
	test('nach dem Entfernen keine doppelte Farbe', () => {
		// Kategorie mit Farbe 1 entfernt, Kategorie mit Farbe 2 bleibt: die neue bekommt Farbe 1, nicht nochmals Farbe 2
		expect(naechsteFarbe([{ name: 'Trainingslager', farbe: EIGENE_FARBEN[1] }])).toBe(EIGENE_FARBEN[0]);
		expect(naechsteFarbe([{ name: 'A', farbe: EIGENE_FARBEN[0] }, { name: 'B', farbe: EIGENE_FARBEN[2] }])).toBe(EIGENE_FARBEN[1]);
	});
});

describe('istVergessen (Tag vorbei, nicht veröffentlicht)', () => {
	const heute = '2026-12-24';

	test('geplant oder in Arbeit und Tag vorbei: vergessen', () => {
		expect(istVergessen({ status: 'geplant', datum: '2026-12-23' }, heute)).toBe(true);
		expect(istVergessen({ status: 'in_arbeit', datum: '2026-11-30' }, heute)).toBe(true);
	});

	test('heute und später: noch nicht vergessen', () => {
		expect(istVergessen({ status: 'geplant', datum: '2026-12-24' }, heute)).toBe(false);
		expect(istVergessen({ status: 'geplant', datum: '2027-01-02' }, heute)).toBe(false);
	});

	test('veröffentlichte Posts und Ideen nie', () => {
		expect(istVergessen({ status: 'veroeffentlicht', datum: '2026-12-01' }, heute)).toBe(false);
		expect(istVergessen({ status: 'idee', datum: '' }, heute)).toBe(false);
	});

	test('ohne Datum von heute (leer) nichts markieren', () => {
		expect(istVergessen({ status: 'geplant', datum: '2026-12-01' }, '')).toBe(false);
	});
});
