// Tests für die festen Werte und kleinen Hilfsfunktionen. Ausführen mit: npm test
import { describe, expect, test } from 'vitest';
import { findePerson, initialen, naechsterStatus, STATUS_EINGEPLANT, STATUS_EINPLANEN } from './config.js';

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
