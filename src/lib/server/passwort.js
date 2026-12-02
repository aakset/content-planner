// Passwörter werden nie im Klartext gespeichert, sondern als Hash mit `scrypt` (in Node eingebaut).
// Ein zufälliger «Salt» pro Passwort sorgt dafür, dass gleiche Passwörter verschiedene Hashes ergeben.
// Diese Datei braucht nur Node und wird auch vom Skript scripts/testdaten.js verwendet.
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

const LAENGE = 64;

/**
 * @param {string} passwort
 * @param {string} salt
 * @returns {Promise<Buffer>}
 */
function rechne(passwort, salt) {
	return new Promise((ok, fehler) => {
		scrypt(passwort, salt, LAENGE, (err, hash) => (err ? fehler(err) : ok(hash)));
	});
}

/**
 * Erzeugt den Text, der in der Datenbank steht: «salt:hash».
 * @param {string} passwort
 */
export async function passwortHash(passwort) {
	const salt = randomBytes(16).toString('hex');
	const hash = await rechne(passwort, salt);
	return `${salt}:${hash.toString('hex')}`;
}

/**
 * Stimmt das eingegebene Passwort mit dem gespeicherten Hash überein?
 * @param {string} passwort
 * @param {string} gespeichert  «salt:hash» aus der Datenbank
 */
export async function passwortPruefen(passwort, gespeichert) {
	const [salt, hashHex] = String(gespeichert ?? '').split(':');
	if (!salt || !hashHex) return false;
	const erwartet = Buffer.from(hashHex, 'hex');
	const hash = await rechne(passwort, salt);
	// timingSafeEqual: Vergleich dauert immer gleich lang (verrät nichts über Teilübereinstimmungen)
	return erwartet.length === hash.length && timingSafeEqual(erwartet, hash);
}
