import { error, fail, redirect } from '@sveltejs/kit';
import { bildEntfernen, bildSpeichern, imTeam, profilSpeichern, teamMitglieder } from '#lib/server/konten.js';
import { kategorieEntfernen, kategorieHinzufuegen, kategorieNamen } from '#lib/server/kategorien.js';
import { pruefeBild, pruefeKategorieName, pruefeProfil } from '#lib/server/pruefung.js';
import { toastAusAdresse } from '#lib/toast.js';

// Team-Seite: Mitglieder mit Rolle, Kategorien, eigenes Profil; den Einladungscode sieht nur der Admin.
export async function load({ locals, url }) {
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
		profil: { name: konto.name, farbe: konto.farbe, rolle: konto.rolle },
		adminName: admin?.name ?? '',
		// Admin zuerst, dann alphabetisch
		liste: mitglieder
			.map(({ email, ...m }) => ({ ...m, istAdmin: m.id === team.adminId, istIch: m.id === konto.id }))
			.sort((a, b) => Number(b.istAdmin) - Number(a.istAdmin)),
		toast: toastAusAdresse(url, [], team.name)
	};
}

export const actions = {
	// Alle Mitglieder dürfen Kategorien hinzufügen
	kategorieHinzufuegen: async ({ request, locals }) => {
		const { team } = imTeam(locals);
		const name = String((await request.formData()).get('name') ?? '').trim();

		const meldung = pruefeKategorieName(name, kategorieNamen(team));
		if (meldung) {
			return fail(400, { name, kategorieFehler: meldung });
		}

		try {
			await kategorieHinzufuegen(team, name);
		} catch (err) {
			console.error('Kategorie hinzufügen fehlgeschlagen:', err);
			return fail(500, { name, kategorieFehler: 'Das hat nicht geklappt. Versuch es nochmals.' });
		}
		redirect(303, '/team?meldung=kategorie-hinzugefuegt');
	},

	// Nur der Admin, und nur selbst hinzugefügte Kategorien (Standard-Kategorien bleiben)
	kategorieEntfernen: async ({ request, locals }) => {
		const { konto, team } = imTeam(locals);
		const name = String((await request.formData()).get('name') ?? '');

		if (team.adminId !== konto.id || !team.kategorien.some((k) => k.name === name)) {
			return fail(403, { name: '', kategorieFehler: 'Diese Kategorie kannst du nicht entfernen.' });
		}

		try {
			await kategorieEntfernen(team.id, name);
		} catch (err) {
			console.error('Kategorie entfernen fehlgeschlagen:', err);
			return fail(500, { name: '', kategorieFehler: 'Das hat nicht geklappt. Versuch es nochmals.' });
		}
		redirect(303, '/team?meldung=kategorie-entfernt');
	},

	// Eigenes Profil (seit AP13): Name, Avatar-Farbe, Rolle im Team
	profil: async ({ request, locals }) => {
		const { konto } = imTeam(locals);
		const formData = await request.formData();
		/** @param {string} feld */
		const text = (feld) => String(formData.get(feld) ?? '').trim();
		const profil = { name: text('name'), farbe: text('farbe'), rolle: text('rolle') };

		const profilFehler = pruefeProfil(profil);
		if (Object.keys(profilFehler).length > 0) {
			return fail(400, { profil, profilFehler });
		}

		try {
			await profilSpeichern(konto.id, profil);
		} catch (err) {
			console.error('Profil speichern fehlgeschlagen:', err);
			return fail(500, { profil, profilFehler: { allgemein: 'Das hat nicht geklappt. Versuch es nochmals.' } });
		}
		redirect(303, '/team?meldung=profil-gespeichert#profil');
	},

	// Profilbild: der Browser verkleinert es vorher auf 256 × 256 Pixel; hier wird es geprüft
	bild: async ({ request, locals }) => {
		const { konto } = imTeam(locals);
		const datei = (await request.formData()).get('bild');
		const bytes = datei instanceof File ? new Uint8Array(await datei.arrayBuffer()) : new Uint8Array();

		const { typ, fehler } = pruefeBild(bytes);
		if (fehler) {
			return fail(400, { bildFehler: fehler });
		}

		try {
			await bildSpeichern(konto.id, bytes, typ);
		} catch (err) {
			console.error('Profilbild speichern fehlgeschlagen:', err);
			return fail(500, { bildFehler: 'Das hat nicht geklappt. Versuch es nochmals.' });
		}
		redirect(303, '/team?meldung=bild-gespeichert#profil');
	},

	bildEntfernen: async ({ locals }) => {
		const { konto } = imTeam(locals);
		try {
			await bildEntfernen(konto.id);
		} catch (err) {
			console.error('Profilbild entfernen fehlgeschlagen:', err);
			return fail(500, { bildFehler: 'Das hat nicht geklappt. Versuch es nochmals.' });
		}
		redirect(303, '/team?meldung=bild-entfernt#profil');
	}
};
