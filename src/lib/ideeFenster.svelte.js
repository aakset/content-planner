// Ob das Fenster «Idee notieren» offen ist. Geteilt zwischen Seitenleiste, Dashboard und Fenster.

export const ideeFenster = $state({ offen: false });

/**
 * Öffnet das Fenster statt die Seite /ideen/neu zu laden (der Link bleibt für Browser ohne JavaScript).
 * @param {MouseEvent} [event]
 */
export function ideeFensterOeffnen(event) {
	// Mit Strg/Cmd geklickt: wie gewohnt in neuem Tab öffnen
	if (event && (event.metaKey || event.ctrlKey || event.shiftKey)) return;
	event?.preventDefault();
	ideeFenster.offen = true;
}
