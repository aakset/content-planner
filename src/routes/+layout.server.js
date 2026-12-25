import { error } from '@sveltejs/kit';
import { teamMitglieder } from '#lib/server/konten.js';
import { alleKategorien } from '#lib/config.js';

// Daten für alle Seiten: angemeldete Person, ihr Team und die Mitglieder
// (für Avatare und die Auswahl «Zuständig») sowie die Kategorien des Teams. Den Einladungscode gibt es nur auf der Team-Seite.
export async function load({ locals }) {
	const { konto, team } = locals;
	if (!konto || !team) {
		return { konto: konto ? { id: konto.id, name: konto.name } : null, team: null, mitglieder: [], kategorien: [] };
	}

	let mitglieder;
	try {
		mitglieder = await teamMitglieder(team.id);
	} catch (err) {
		console.error('Mitglieder laden fehlgeschlagen:', err);
		error(503, 'Die Seite konnte nicht geladen werden. Versuch es später nochmals.');
	}

	return {
		konto: { id: konto.id, name: konto.name, initialen: konto.initialen, farbe: konto.farbe, bild: konto.bild },
		team: { id: team.id, name: team.name, istAdmin: team.adminId === konto.id },
		mitglieder: mitglieder.map(({ id, name, initialen, farbe, bild }) => ({ id, name, initialen, farbe, bild })),
		// Standard- und eigene Kategorien mit Farben (für Auswahl und Etiketten)
		kategorien: alleKategorien(team.kategorien)
	};
}
