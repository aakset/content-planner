<script>
	import KategorieAuswahl from '#lib/components/KategorieAuswahl.svelte';

	/**
	 * Felder einer neuen Idee (Titel, Kategorie, Notiz); gleich auf der Seite «Idee notieren»
	 * und im Fenster, das «+ Idee notieren» öffnet.
	 * @type {{
	 *   werte?: { titel?: string, kategorien?: string[], notiz?: string },
	 *   fehler?: Record<string, string | undefined>,
	 *   neueKategorie?: string,
	 *   id?: string
	 * }}
	 * `id`: Vorsilbe für die IDs, damit Seite und Fenster nicht dieselben IDs haben.
	 */
	let { werte = {}, fehler = {}, neueKategorie = '', id = 'idee' } = $props();
</script>

<div class="feld">
	<label for="{id}-titel">Titel</label>
	<input
		id="{id}-titel"
		name="titel"
		maxlength="100"
		placeholder="z. B. Vorstellung neue Trainerin"
		value={werte.titel ?? ''}
		aria-invalid={fehler.titel ? 'true' : undefined}
		aria-describedby={fehler.titel ? `${id}-titel-fehler` : undefined}
	/>
	{#if fehler.titel}<p class="feld-fehler" id="{id}-titel-fehler">{fehler.titel}</p>{/if}
</div>

<div class="feld">
	<KategorieAuswahl gewaehlt={werte.kategorien ?? []} neu={neueKategorie} fehler={fehler.kategorien} id="{id}-kategorie" />
</div>

<div class="feld">
	<label for="{id}-notiz">Notiz (optional)</label>
	<textarea
		id="{id}-notiz"
		name="notiz"
		rows="3"
		maxlength="500"
		value={werte.notiz ?? ''}
		aria-invalid={fehler.notiz ? 'true' : undefined}
		aria-describedby={fehler.notiz ? `${id}-notiz-fehler` : undefined}
	></textarea>
	{#if fehler.notiz}<p class="feld-fehler" id="{id}-notiz-fehler">{fehler.notiz}</p>{/if}
</div>

<style>
	.feld {
		margin-bottom: 1.1rem;
	}

	.feld-fehler {
		margin: 0.3rem 0 0;
		color: var(--c-fehler);
		font-size: 0.9rem;
	}

	[aria-invalid='true'] {
		border-color: var(--c-fehler);
		border-width: 2px;
	}
</style>
