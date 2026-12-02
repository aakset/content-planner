import { sitzungLaden } from '#lib/server/konten.js';

// Läuft vor jeder Anfrage: Wer ist angemeldet, und darf die Person diese Seite sehen?

/** Seiten, die man ohne Anmeldung sehen darf. */
const OHNE_LOGIN = ['/login', '/registrieren'];
/** Seiten für Angemeldete ohne Team. */
const OHNE_TEAM = ['/team/beitreten', '/abmelden'];

/** @param {string} ziel */
const weiter = (ziel) => new Response(null, { status: 303, headers: { location: ziel } });

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	event.locals.konto = null;
	event.locals.team = null;

	const token = event.cookies.get('sitzung');
	if (token) {
		try {
			const sitzung = await sitzungLaden(token);
			if (sitzung) {
				event.locals.konto = sitzung.konto;
				event.locals.team = sitzung.team;
			} else {
				event.cookies.delete('sitzung', { path: '/' }); // abgelaufen oder unbekannt
			}
		} catch (err) {
			console.error('Sitzung laden fehlgeschlagen:', err);
		}
	}

	const pfad = event.url.pathname;
	const { konto, team } = event.locals;

	if (!konto && !OHNE_LOGIN.includes(pfad)) return weiter('/login');
	if (konto && OHNE_LOGIN.includes(pfad)) return weiter('/');
	if (konto && !team && !OHNE_TEAM.includes(pfad)) return weiter('/team/beitreten');

	return resolve(event);
}
