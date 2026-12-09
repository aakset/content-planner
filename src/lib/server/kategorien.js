// Kategorien eines Teams: die Standard-Kategorien (config.js) und die selbst hinzugefügten
// (im Team-Dokument unter `kategorien`, mit Name und Farbe).
import { ObjectId } from 'mongodb';
import { teams } from './db.js';
import { alleKategorien, naechsteFarbe } from '#lib/config.js';

/**
 * Namen aller Kategorien des Teams (Standard und eigene).
 * @param {import('./konten.js').Team} team
 */
export function kategorieNamen(team) {
	return alleKategorien(team.kategorien).map((k) => k.name);
}

/**
 * Fügt dem Team eine eigene Kategorie hinzu; die Farbe wird der Reihe nach vergeben.
 * @param {import('./konten.js').Team} team
 * @param {string} name  bereits geprüft
 */
export async function kategorieHinzufuegen(team, name) {
	const kategorie = { name, farbe: naechsteFarbe(team.kategorien) };
	// Nur hinzufügen, wenn es den Namen im Team noch nicht gibt (auch bei zwei gleichzeitigen Anfragen)
	await teams().updateOne(
		{ _id: new ObjectId(team.id), 'kategorien.name': { $ne: name } },
		{ $push: /** @type {any} */ ({ kategorien: kategorie }) }
	);
	return kategorie;
}

/**
 * Entfernt eine eigene Kategorie. Posts behalten ihren Kategorienamen (wird dann grau angezeigt).
 * @param {string} teamId
 * @param {string} name
 */
export async function kategorieEntfernen(teamId, name) {
	await teams().updateOne({ _id: new ObjectId(teamId) }, { $pull: /** @type {any} */ ({ kategorien: { name } }) });
}
