// Tests für den Passwort-Hash. Ausführen mit: npm test
import { describe, expect, test } from 'vitest';
import { passwortHash, passwortPruefen } from './passwort.js';

describe('passwortHash', () => {
	test('Format «salt:hash» in Hex, kein Klartext', async () => {
		const hash = await passwortHash('geheim123');
		expect(hash).toMatch(/^[0-9a-f]{32}:[0-9a-f]{128}$/);
		expect(hash).not.toContain('geheim123');
	});
	test('gleiches Passwort, anderer Hash (zufälliger Salt)', async () => {
		expect(await passwortHash('geheim123')).not.toBe(await passwortHash('geheim123'));
	});
});

describe('passwortPruefen', () => {
	test('richtiges und falsches Passwort', async () => {
		const hash = await passwortHash('geheim123');
		expect(await passwortPruefen('geheim123', hash)).toBe(true);
		expect(await passwortPruefen('Geheim123', hash)).toBe(false);
		expect(await passwortPruefen('', hash)).toBe(false);
	});
	test('kaputter oder fehlender Hash in der Datenbank', async () => {
		expect(await passwortPruefen('geheim123', '')).toBe(false);
		expect(await passwortPruefen('geheim123', 'ohne-doppelpunkt')).toBe(false);
		expect(await passwortPruefen('geheim123', 'abcd:1234')).toBe(false);
	});
});
