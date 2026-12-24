// Tests für die Texte im Toast und wann «Rückgängig» angeboten wird. Ausführen mit: npm test
import { describe, expect, test } from 'vitest';
import { toastAusAdresse } from './toast.js';

/**
 * Ein Post für die Tests; Felder pro Test überschreibbar.
 * @param {Partial<import('#lib/server/posts.js').Post>} felder
 * @returns {import('#lib/server/posts.js').Post}
 */
function post(felder) {
	return {
		id: 'p1',
		titel: 'Chlausturnier',
		kategorien: ['Event'],
		notiz: '',
		status: 'geplant',
		datum: '2026-12-04',
		uhrzeit: '17:00',
		zustaendig: 'lea',
		plattform: 'instagram',
		erstelltVon: 'lea',
		erstelltAm: new Date('2026-12-01T10:00:00Z'),
		...felder
	};
}

/** @param {string} suche */
const adresse = (suche) => new URL(`http://localhost/board${suche}`);

describe('ohne oder mit unbekannter Meldung', () => {
	test('kein Toast', () => {
		expect(toastAusAdresse(adresse(''), [])).toBeNull();
		expect(toastAusAdresse(adresse('?meldung=gibtsnicht'), [])).toBeNull();
	});
});

describe('einfache Meldungen ohne «Rückgängig»', () => {
	test.each([
		['neu', 'Idee notiert.'],
		['gespeichert', 'Post gespeichert.'],
		['geloescht', 'Post gelöscht.'],
		['abgemeldet', 'Du bist abgemeldet.'],
		['zurueck-idee', 'Rückgängig gemacht: Die Idee ist wieder in der Ablage.']
	])('meldung=%s → «%s»', (meldung, text) => {
		expect(toastAusAdresse(adresse(`?meldung=${meldung}`), [])).toEqual({ text, art: 'erfolg' });
	});
	test('Willkommen mit Teamname', () => {
		expect(toastAusAdresse(adresse('?meldung=willkommen'), [], 'TV Musterhausen')?.text).toBe(
			'Willkommen im Team TV Musterhausen.'
		);
	});
	test('Fehler beim Rückgängig ist ein Fehler-Toast', () => {
		expect(toastAusAdresse(adresse('?meldung=rueckgaengig-fehler'), [])?.art).toBe('fehler');
	});
});

describe('nach dem Einplanen', () => {
	test('Text mit Tag und Uhrzeit, «Rückgängig» zurück zur Idee', () => {
		const toast = toastAusAdresse(adresse('?meldung=eingeplant&id=p1'), [post({})]);
		expect(toast?.text).toBe('Post eingeplant für Fr, 4. Dez, 17:00');
		expect(toast?.rueckgaengig).toEqual({ id: 'p1', art: 'einplanen', status: 'geplant' });
	});
	test('schon rückgängig gemacht (wieder Idee): kein «Rückgängig» mehr', () => {
		const toast = toastAusAdresse(adresse('?meldung=eingeplant&id=p1'), [post({ status: 'idee' })]);
		expect(toast).toEqual({ text: 'Post eingeplant.', art: 'erfolg' });
	});
});

describe('nach «Weiter zu …» oder Ziehen', () => {
	test('«Rückgängig» auf den Status vorher', () => {
		const toast = toastAusAdresse(adresse('?meldung=status-veroeffentlicht&id=p1&vorher=in_arbeit'), [
			post({ status: 'veroeffentlicht' })
		]);
		expect(toast?.text).toBe('Status geändert: Veröffentlicht.');
		expect(toast?.rueckgaengig).toEqual({ id: 'p1', art: 'status', status: 'veroeffentlicht', vorher: 'in_arbeit' });
	});
	test('Post hat inzwischen einen anderen Status: kein «Rückgängig»', () => {
		const toast = toastAusAdresse(adresse('?meldung=status-veroeffentlicht&id=p1&vorher=in_arbeit'), [
			post({ status: 'geplant' })
		]);
		expect(toast?.rueckgaengig).toBeUndefined();
	});
	test('nie zurück zur Idee und nicht ohne «vorher»', () => {
		const posts = [post({ status: 'in_arbeit' })];
		expect(toastAusAdresse(adresse('?meldung=status-in_arbeit&id=p1&vorher=idee'), posts)?.rueckgaengig).toBeUndefined();
		expect(toastAusAdresse(adresse('?meldung=status-in_arbeit&id=p1'), posts)?.rueckgaengig).toBeUndefined();
	});
	test('nach dem Zurücksetzen: Name des aktuellen Status', () => {
		expect(toastAusAdresse(adresse('?meldung=zurueck-status&id=p1'), [post({ status: 'in_arbeit' })])?.text).toBe(
			'Status zurückgesetzt: In Arbeit.'
		);
	});
});
