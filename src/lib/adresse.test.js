// Tests für Rücksprung-Adressen. Ausführen mit: npm test
import { describe, expect, test } from 'vitest';
import { mitMeldung, ohneMeldung, zurueckAdresse } from './adresse.js';

describe('zurueckAdresse', () => {
	test('Pfade innerhalb der App sind erlaubt', () => {
		expect(zurueckAdresse('/?woche=2026-12-07', '/board')).toBe('/?woche=2026-12-07');
		expect(zurueckAdresse('/team', '/board')).toBe('/team');
	});
	test('fremde oder fehlende Adressen → Standard', () => {
		expect(zurueckAdresse('//example.com', '/board')).toBe('/board');
		expect(zurueckAdresse('/\\example.com', '/board')).toBe('/board');
		expect(zurueckAdresse('https://example.com', '/board')).toBe('/board');
		expect(zurueckAdresse('', '/board')).toBe('/board');
		expect(zurueckAdresse(null, '/')).toBe('/');
	});
});

describe('mitMeldung', () => {
	test('hängt die Meldung an, auch an vorhandene Angaben', () => {
		expect(mitMeldung('/board', { meldung: 'neu' })).toBe('/board?meldung=neu');
		expect(mitMeldung('/?woche=2026-12-07', { meldung: 'gespeichert' })).toBe('/?woche=2026-12-07&meldung=gespeichert');
	});
	test('ersetzt alte Toast-Angaben statt sie zu verdoppeln', () => {
		expect(mitMeldung('/board?meldung=neu&id=1&vorher=geplant', { meldung: 'geloescht' })).toBe('/board?meldung=geloescht');
	});
	test('mehrere Angaben in der gegebenen Reihenfolge', () => {
		expect(mitMeldung('/board', { meldung: 'status-geplant', id: 'p1', vorher: 'in_arbeit' })).toBe(
			'/board?meldung=status-geplant&id=p1&vorher=in_arbeit'
		);
	});
});

describe('ohneMeldung', () => {
	test('entfernt nur die Toast-Angaben', () => {
		expect(ohneMeldung(new URL('http://localhost/?woche=2026-12-07&meldung=neu&id=1'))).toBe('/?woche=2026-12-07');
	});
});
