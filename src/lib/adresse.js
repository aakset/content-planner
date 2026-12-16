// Rücksprung nach einer Aktion: dorthin, wo man herkam (z. B. Dashboard statt Board),
// mit der Meldung für den Toast in der Adresse.

/**
 * Prüft eine Rücksprung-Adresse aus einem Formular oder der Adresszeile.
 * Erlaubt sind nur Pfade innerhalb der App (beginnen mit «/», aber nicht mit «//»),
 * damit niemand auf eine fremde Seite weiterleiten kann.
 * @param {string | null | undefined} wert
 * @param {string} standard  Ziel, wenn der Wert fehlt oder nicht erlaubt ist
 */
export function zurueckAdresse(wert, standard) {
	const text = String(wert ?? '');
	return text.startsWith('/') && !text.startsWith('//') && !text.startsWith('/\\') ? text : standard;
}

/**
 * Hängt Angaben für den Toast an eine Adresse an und ersetzt alte Angaben gleichen Namens.
 * @param {string} ziel  z. B. «/?woche=2026-12-07»
 * @param {Record<string, string>} angaben  z. B. { meldung: 'neu' }
 */
export function mitMeldung(ziel, angaben) {
	const url = new URL(ziel, 'http://app');
	for (const name of ['meldung', 'id', 'vorher']) url.searchParams.delete(name);
	for (const [name, wert] of Object.entries(angaben)) url.searchParams.set(name, wert);
	return url.pathname + url.search;
}

/**
 * Aktuelle Seite ohne Toast-Angaben (für «zurück hierher»).
 * @param {URL | { pathname: string, search: string }} url
 */
export function ohneMeldung(url) {
	return mitMeldung(url.pathname + url.search, {});
}
