// Tests für die Datumsfunktionen (Schweizer Zeit, Wochen, Kalenderwochen).
// Ausführen mit: npm test
import { describe, expect, test } from 'vitest';
import {
	erstelltText,
	gruss,
	heuteText,
	istDatumText,
	kalenderwoche,
	kurzDatum,
	montagDerWoche,
	tageDerWoche,
	tageVerschieben,
	wochenTitel
} from './datum.js';

describe('kurzDatum', () => {
	test('Wochentag, Tag und Monat', () => {
		expect(kurzDatum('2026-11-27')).toBe('Fr, 27. Nov');
		expect(kurzDatum('2026-03-01')).toBe('So, 1. März');
	});
	test('leer bleibt leer (Ideen ohne Datum)', () => {
		expect(kurzDatum('')).toBe('');
	});
});

describe('istDatumText', () => {
	test('gültige Daten', () => {
		expect(istDatumText('2026-12-08')).toBe(true);
		expect(istDatumText('2028-02-29')).toBe(true); // Schaltjahr
	});
	test('ungültige Daten', () => {
		expect(istDatumText('2026-02-31')).toBe(false);
		expect(istDatumText('2027-02-29')).toBe(false); // kein Schaltjahr
		expect(istDatumText('2026-13-01')).toBe(false);
		expect(istDatumText('2026-1-1')).toBe(false);
		expect(istDatumText('')).toBe(false);
	});
});

describe('heuteText (Schweizer Zeit, Server läuft in UTC)', () => {
	test('kurz nach Mitternacht in Zürich ist schon der nächste Tag (Winterzeit)', () => {
		expect(heuteText(new Date('2026-12-08T23:30:00Z'))).toBe('2026-12-09');
	});
	test('kurz nach Mitternacht in Zürich (Sommerzeit)', () => {
		expect(heuteText(new Date('2026-06-30T22:30:00Z'))).toBe('2026-07-01');
	});
	test('kurz vor Mitternacht ist noch derselbe Tag', () => {
		expect(heuteText(new Date('2026-12-08T22:59:00Z'))).toBe('2026-12-08');
	});
});

describe('tageVerschieben', () => {
	test('über Monats- und Jahresgrenzen', () => {
		expect(tageVerschieben('2026-11-30', 7)).toBe('2026-12-07');
		expect(tageVerschieben('2026-12-30', 3)).toBe('2027-01-02');
		expect(tageVerschieben('2026-01-01', -1)).toBe('2025-12-31');
	});
	test('über die Umstellung auf Sommerzeit (29. März 2026)', () => {
		expect(tageVerschieben('2026-03-28', 2)).toBe('2026-03-30');
	});
	test('Schalttag', () => {
		expect(tageVerschieben('2028-02-28', 1)).toBe('2028-02-29');
	});
});

describe('montagDerWoche', () => {
	test('Montag bleibt Montag', () => {
		expect(montagDerWoche('2026-11-30')).toBe('2026-11-30');
	});
	test('Sonntag gehört zur Woche davor', () => {
		expect(montagDerWoche('2026-12-06')).toBe('2026-11-30');
	});
	test('Woche über den Jahreswechsel', () => {
		expect(montagDerWoche('2026-01-01')).toBe('2025-12-29');
	});
});

describe('tageDerWoche', () => {
	test('sieben Tage von Montag bis Sonntag', () => {
		const tage = tageDerWoche('2026-11-30');
		expect(tage).toHaveLength(7);
		expect(tage[0]).toEqual({ datum: '2026-11-30', wochentag: 'Mo', tag: 30 });
		expect(tage[6]).toEqual({ datum: '2026-12-06', wochentag: 'So', tag: 6 });
	});
});

describe('kalenderwoche (ISO 8601)', () => {
	test('normale Woche', () => {
		expect(kalenderwoche('2026-11-30')).toBe(49);
	});
	test('2026 hat 53 Wochen (1. Januar ist ein Donnerstag)', () => {
		expect(kalenderwoche('2026-12-28')).toBe(53);
		expect(kalenderwoche('2027-01-04')).toBe(1);
	});
	test('Woche 1 beginnt im Vorjahr', () => {
		expect(kalenderwoche('2025-12-29')).toBe(1);
	});
});

describe('wochenTitel', () => {
	test('Titel über dem Wochenraster', () => {
		expect(wochenTitel('2026-11-30')).toBe('KW 49 · 30. Nov – 6. Dez');
		expect(wochenTitel('2026-12-28')).toBe('KW 53 · 28. Dez – 3. Jan');
	});
});

describe('gruss (Grenzen 11 und 18 Uhr, Schweizer Zeit)', () => {
	test('Winterzeit (UTC+1)', () => {
		expect(gruss(new Date('2026-12-08T09:59:00Z'))).toBe('Guten Morgen'); // 10:59
		expect(gruss(new Date('2026-12-08T10:00:00Z'))).toBe('Guten Tag'); // 11:00
		expect(gruss(new Date('2026-12-08T16:59:00Z'))).toBe('Guten Tag'); // 17:59
		expect(gruss(new Date('2026-12-08T17:00:00Z'))).toBe('Guten Abend'); // 18:00
	});
	test('Sommerzeit (UTC+2)', () => {
		expect(gruss(new Date('2026-07-01T08:59:00Z'))).toBe('Guten Morgen'); // 10:59
		expect(gruss(new Date('2026-07-01T09:00:00Z'))).toBe('Guten Tag'); // 11:00
	});
	test('kurz nach Mitternacht', () => {
		expect(gruss(new Date('2026-12-08T23:30:00Z'))).toBe('Guten Morgen'); // 00:30
	});
});

describe('erstelltText', () => {
	const jetzt = new Date('2026-12-08T10:00:00Z');
	test('heute und gestern', () => {
		expect(erstelltText(new Date('2026-12-08T07:00:00Z'), jetzt)).toBe('heute');
		expect(erstelltText(new Date('2026-12-07T12:00:00Z'), jetzt)).toBe('gestern');
	});
	test('Tagesgrenze in Schweizer Zeit: 23:30 UTC am 7. ist schon der 8.', () => {
		expect(erstelltText(new Date('2026-12-07T23:30:00Z'), jetzt)).toBe('heute');
	});
	test('älter: Tag und Monat', () => {
		expect(erstelltText(new Date('2026-11-20T12:00:00Z'), jetzt)).toBe('20. Nov');
	});
});
