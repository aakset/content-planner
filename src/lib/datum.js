// Hilfsfunktionen für Datumsangaben.
// Alles wird in Schweizer Zeit gerechnet. Der Server auf Netlify läuft in UTC,
// sonst wäre «heute» kurz nach Mitternacht auf Server und Browser verschieden.

const ZEITZONE = 'Europe/Zurich';
const MONATE = ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sept', 'Okt', 'Nov', 'Dez'];

/**
 * Jahr, Monat (1–12) und Tag eines Zeitpunkts in Schweizer Zeit.
 * @param {Date} datum
 */
function tagInZuerich(datum) {
	// 'en-CA' liefert das Format JJJJ-MM-TT
	const text = new Intl.DateTimeFormat('en-CA', { timeZone: ZEITZONE }).format(datum);
	const [jahr, monat, tag] = text.split('-').map(Number);
	return { jahr, monat, tag };
}

const WOCHENTAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

/**
 * Kurzes Datum für Karten, z. B. «Fr, 27. Nov». Erwartet Text im Format JJJJ-MM-TT.
 * @param {string} datum
 */
export function kurzDatum(datum) {
	if (!datum) return '';
	const [jahr, monat, tag] = datum.split('-').map(Number);
	// Nur für den Wochentag; UTC, damit keine Zeitzone dazwischenfunkt
	const wochentag = WOCHENTAGE[new Date(Date.UTC(jahr, monat - 1, tag)).getUTCDay()];
	return `${wochentag}, ${tag}. ${MONATE[monat - 1]}`;
}

/**
 * Kurzangabe, wann etwas erstellt wurde: «heute», «gestern» oder z. B. «20. Nov».
 * @param {Date} datum
 * @param {Date} [jetzt]
 */
export function erstelltText(datum, jetzt = new Date()) {
	const d = tagInZuerich(datum);
	const h = tagInZuerich(jetzt);
	const tageDazwischen =
		(Date.UTC(h.jahr, h.monat - 1, h.tag) - Date.UTC(d.jahr, d.monat - 1, d.tag)) / 86_400_000;

	if (tageDazwischen === 0) return 'heute';
	if (tageDazwischen === 1) return 'gestern';
	return `${d.tag}. ${MONATE[d.monat - 1]}`;
}

// ---------- Wochen (Dashboard) ----------
// Tage werden als Text «JJJJ-MM-TT» weitergegeben, wie sie auch in der Datenbank stehen.
// Gerechnet wird in UTC, damit keine Zeitzone und keine Sommerzeit dazwischenfunkt.

/**
 * Text «JJJJ-MM-TT» → Date (UTC, Mitternacht). Ungültige Angaben (z. B. 31. Februar) → null.
 * @param {string} text
 */
function zuDatum(text) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
	const [jahr, monat, tag] = text.split('-').map(Number);
	const datum = new Date(Date.UTC(jahr, monat - 1, tag));
	return datum.getUTCMonth() === monat - 1 && datum.getUTCDate() === tag ? datum : null;
}

/**
 * Date (UTC) → Text «JJJJ-MM-TT».
 * @param {Date} datum
 */
function zuText(datum) {
	return datum.toISOString().slice(0, 10);
}

/**
 * Ist der Text ein gültiges Datum im Format JJJJ-MM-TT?
 * @param {string} text
 */
export function istDatumText(text) {
	return zuDatum(text) !== null;
}

/**
 * Das heutige Datum in Schweizer Zeit als «JJJJ-MM-TT».
 * @param {Date} [jetzt]
 */
export function heuteText(jetzt = new Date()) {
	const { jahr, monat, tag } = tagInZuerich(jetzt);
	return zuText(new Date(Date.UTC(jahr, monat - 1, tag)));
}

/**
 * Datum um eine Anzahl Tage verschieben, z. B. eine Woche zurück mit -7.
 * @param {string} text  gültiges Datum «JJJJ-MM-TT»
 * @param {number} tage
 */
export function tageVerschieben(text, tage) {
	const datum = /** @type {Date} */ (zuDatum(text));
	datum.setUTCDate(datum.getUTCDate() + tage);
	return zuText(datum);
}

/**
 * Der Montag der Woche, in der das Datum liegt.
 * @param {string} text  gültiges Datum «JJJJ-MM-TT»
 */
export function montagDerWoche(text) {
	const wochentag = /** @type {Date} */ (zuDatum(text)).getUTCDay(); // 0 = Sonntag
	const tageSeitMontag = (wochentag + 6) % 7;
	return tageVerschieben(text, -tageSeitMontag);
}

/**
 * Die 7 Tage einer Woche, z. B. { datum: '2026-11-30', wochentag: 'Mo', tag: 30 }.
 * @param {string} montag
 */
export function tageDerWoche(montag) {
	return [0, 1, 2, 3, 4, 5, 6].map((i) => {
		const datum = tageVerschieben(montag, i);
		const d = /** @type {Date} */ (zuDatum(datum));
		return { datum, wochentag: WOCHENTAGE[d.getUTCDay()], tag: d.getUTCDate() };
	});
}

/**
 * Kalenderwoche nach ISO 8601: Woche 1 ist die Woche mit dem ersten Donnerstag im Jahr.
 * @param {string} montag
 */
export function kalenderwoche(montag) {
	const donnerstag = /** @type {Date} */ (zuDatum(tageVerschieben(montag, 3)));
	const neujahr = Date.UTC(donnerstag.getUTCFullYear(), 0, 1);
	const tagImJahr = (donnerstag.getTime() - neujahr) / 86_400_000; // 0 = 1. Januar
	return Math.floor(tagImJahr / 7) + 1;
}

/**
 * Überschrift einer Woche, z. B. «KW 49 · 30. Nov – 6. Dez».
 * @param {string} montag
 */
export function wochenTitel(montag) {
	/** @param {string} text */
	const kurz = (text) => {
		const [, monat, tag] = text.split('-').map(Number);
		return `${tag}. ${MONATE[monat - 1]}`;
	};
	return `KW ${kalenderwoche(montag)} · ${kurz(montag)} – ${kurz(tageVerschieben(montag, 6))}`;
}

/**
 * Gruss nach Tageszeit in Schweizer Zeit: bis 11 Uhr «Guten Morgen», bis 18 Uhr «Guten Tag», danach «Guten Abend».
 * @param {Date} [jetzt]
 */
export function gruss(jetzt = new Date()) {
	// formatToParts, weil format() je nach Sprache z. B. «10 Uhr» liefert
	const teile = new Intl.DateTimeFormat('de-CH', {
		timeZone: ZEITZONE,
		hour: 'numeric',
		hourCycle: 'h23'
	}).formatToParts(jetzt);
	const stunde = Number(teile.find((teil) => teil.type === 'hour')?.value);
	if (stunde < 11) return 'Guten Morgen';
	if (stunde < 18) return 'Guten Tag';
	return 'Guten Abend';
}
