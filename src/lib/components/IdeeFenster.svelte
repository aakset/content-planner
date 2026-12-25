<script>
	import { applyAction, enhance } from '$app/forms';
	import { page } from '$app/state';
	import IdeeFelder from '#lib/components/IdeeFelder.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { ohneMeldung } from '#lib/adresse.js';
	import { ideeFenster } from '#lib/ideeFenster.svelte.js';

	/**
	 * Fenster «Idee notieren» über der aktuellen Seite (statt Seitenwechsel).
	 * Das <dialog>-Element hält die Tastatur im Fenster, Esc schliesst es.
	 * Nach dem Speichern geht es auf dieselbe Seite zurück, mit «Idee notiert.».
	 */

	/** @type {HTMLDialogElement | undefined} */
	let dialog = $state();
	/** Rückmeldung des Servers bei Fehlern (Werte und Meldungen) */
	/** @type {{ werte?: Record<string, string>, fehler?: Record<string, string | undefined>, neueKategorie?: string } | null} */
	let antwort = $state(null);
	let sendet = $state(false);
	// Bei jedem Öffnen ein neues, leeres Formular
	let schluessel = $state(0);

	$effect(() => {
		if (!dialog) return;
		if (ideeFenster.offen && !dialog.open) {
			antwort = null;
			schluessel += 1;
			dialog.showModal();
		} else if (!ideeFenster.offen && dialog.open) {
			dialog.close();
		}
	});

	/** @type {import('$app/forms').SubmitFunction} */
	function absenden() {
		sendet = true;
		return async ({ result }) => {
			sendet = false;
			if (result.type === 'failure') {
				// Fenster bleibt offen, Meldungen bei den Feldern
				antwort = /** @type {any} */ (result.data);
				return;
			}
			ideeFenster.offen = false;
			await applyAction(result); // Weiterleitung zurück auf diese Seite mit Toast
		};
	}
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="fenster-ueberschrift"
	onclose={() => (ideeFenster.offen = false)}
	onclick={(e) => {
		// Klick auf den abgedunkelten Hintergrund schliesst das Fenster
		if (e.target === dialog) ideeFenster.offen = false;
	}}
>
	<div class="inhalt">
		<div class="kopf">
			<h2 id="fenster-ueberschrift">Idee notieren</h2>
			<button class="schliessen" type="button" aria-label="Fenster schliessen" onclick={() => (ideeFenster.offen = false)}>×</button>
		</div>

		{#if antwort?.fehler?.allgemein}
			<Meldung art="fehler">{antwort.fehler.allgemein}</Meldung>
		{/if}

		{#key schluessel}
			<form method="POST" action="/ideen/neu" use:enhance={absenden} novalidate>
				<input type="hidden" name="zurueck" value={ohneMeldung(new URL(page.url.href))} />
				<IdeeFelder
					werte={antwort?.werte}
					fehler={antwort?.fehler}
					neueKategorie={antwort?.neueKategorie ?? ''}
					id="fenster"
				/>
				<div class="aktionen">
					<button class="knopf" type="submit" disabled={sendet}>Idee speichern</button>
					<button class="abbrechen" type="button" onclick={() => (ideeFenster.offen = false)}>Abbrechen</button>
				</div>
			</form>
		{/key}
	</div>
</dialog>

<style>
	dialog {
		width: min(36rem, calc(100vw - 2rem));
		max-height: calc(100vh - 3rem);
		padding: 0;
		border: none;
		border-radius: var(--radius-gross);
		background: var(--c-gelb);
		box-shadow: 0 20px 50px rgb(16 24 40 / 0.25);
	}

	dialog[open] {
		animation: herein var(--dauer-lang) var(--kurve);
	}

	dialog::backdrop {
		background: rgb(27 35 50 / 0.45);
		animation: abdunkeln var(--dauer-lang) ease-out;
	}

	@keyframes herein {
		from {
			opacity: 0;
			transform: translateY(12px) scale(0.98);
		}
	}

	@keyframes abdunkeln {
		from {
			opacity: 0;
		}
	}

	.inhalt {
		padding: 1.4rem 1.5rem 1.5rem;
	}

	.kopf {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
	}

	h2 {
		margin: 0;
		font-size: 1.4rem;
	}

	.schliessen {
		padding: 0 0.3rem;
		border: none;
		background: none;
		font-size: 1.6rem;
		line-height: 1;
		cursor: pointer;
	}

	.aktionen {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.abbrechen {
		padding: 0;
		border: none;
		background: none;
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}

	.knopf:disabled {
		opacity: 0.6;
		cursor: wait;
	}
</style>
