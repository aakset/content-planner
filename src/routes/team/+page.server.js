import { error } from '@sveltejs/kit';
import { imTeam, teamMitglieder } from '#lib/server/konten.js';

// Team-Seite: Mitglieder mit Rolle; den Einladungscode sieht nur der Admin.
export async function load({ locals }) {
	const { konto, team } = imTeam(locals);

	let mitglieder;
	try {
		mitglieder = await teamMitglieder(team.id);
	} catch (err) {
		console.error('Team laden fehlgeschlagen:', err);
		error(503, 'Die Team-Seite konnte nicht geladen werden. Versuch es später nochmals.');
	}

	const istAdmin = team.adminId === konto.id;
	const admin = mitglieder.find((m) => m.id === team.adminId);

	return {
		code: istAdmin ? team.code : null,
		adminName: admin?.name ?? '',
		// Admin zuerst, dann alphabetisch
		liste: mitglieder
			.map((m) => ({ ...m, istAdmin: m.id === team.adminId, istIch: m.id === konto.id }))
			.sort((a, b) => Number(b.istAdmin) - Number(a.istAdmin))
	};
}
