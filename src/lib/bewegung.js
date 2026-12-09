// Animationen mit den Bordmitteln von Svelte. Wer im System «Bewegung reduzieren» eingestellt hat,
// bekommt keine Bewegung (Dauer 0).
import { crossfade } from 'svelte/transition';
import { cubicOut } from 'svelte/easing';

/** Ist «Bewegung reduzieren» eingestellt? (auf dem Server immer nein) */
export function bewegungReduziert() {
	return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Dauer für animate:flip (Karten rutschen an ihren neuen Platz in derselben Liste). */
export function flipDauer() {
	return bewegungReduziert() ? 0 : 250;
}

/**
 * Karten «fliegen» von einer Board-Spalte in die andere: `senden` beim Verlassen,
 * `empfangen` beim Ankommen, verbunden über die Post-ID als Schlüssel.
 */
export const [senden, empfangen] = crossfade({
	duration: (distanz) => (bewegungReduziert() ? 0 : Math.min(450, Math.sqrt(distanz * 250))),
	easing: cubicOut,
	// Ohne Gegenstück (z. B. neuer oder gelöschter Post): nur ein- bzw. ausblenden
	fallback: () => ({ duration: bewegungReduziert() ? 0 : 200, css: (t) => `opacity: ${t}` })
});
