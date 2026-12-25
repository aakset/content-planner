<script>
	import { page } from '$app/state';
	import { FARBE_UNBEKANNT, KATEGORIE_MAX, KATEGORIEN_PRO_POST } from '#lib/config.js';

	/**
	 * Auswahl von 1 bis 3 Kategorien als farbige Chips (Checkboxen) und «+ Neue Kategorie».
	 * Eine neu eingetippte Kategorie kommt dazu; der Server legt sie beim Speichern im Team an.
	 * Sind 3 angekreuzt, lassen sich die übrigen nicht mehr wählen (der Server prüft es auch).
	 * `<details>` klappt das Eingabefeld auch ohne JavaScript auf.
	 * `id`: Vorsilbe für die IDs, falls das Formular zweimal auf der Seite steht (Seite und Fenster).
	 * @type {{ gewaehlt: string[], neu?: string, fehler?: string, id?: string }}
	 */
	let { gewaehlt, neu = '', fehler, id = 'kategorie' } = $props();

	// Was gerade angekreuzt ist: startet mit den gespeicherten bzw. eingegebenen Kategorien
	// und folgt ihnen, wenn das Formular neu kommt (z. B. nach einem Fehler)
	let angekreuzt = $derived([...gewaehlt]);
	// Offen, wenn schon ein Name eingetippt ist (z. B. nach einem Fehler). Mit bind:open bleibt es offen,
	// wenn man danach eine Kategorie ankreuzt (ein festes open={…} klappte es dabei wieder zu).
	let neuOffen = $derived(neu !== '');
	const voll = $derived(angekreuzt.length >= KATEGORIEN_PRO_POST);

	/** @type {import('#lib/config.js').Kategorie[]} */
	const kategorien = $derived(page.data.kategorien ?? []);
	// Kategorien, die es im Team nicht mehr gibt, bleiben für diesen Post wählbar
	const liste = $derived([
		...kategorien,
		...gewaehlt.filter((name) => !kategorien.some((k) => k.name === name)).map((name) => ({ name, farbe: FARBE_UNBEKANNT }))
	]);
</script>

<fieldset class:ungueltig={fehler} aria-describedby={fehler ? `${id}-fehler` : `${id}-hinweis`}>
	<legend>Kategorien <span class="anzahl" id="{id}-hinweis">({angekreuzt.length} von höchstens {KATEGORIEN_PRO_POST})</span></legend>
	<div class="chips">
		{#each liste as kategorie (kategorie.name)}
			<label class="chip" class:gesperrt={voll && !angekreuzt.includes(kategorie.name)}>
				<input
					type="checkbox"
					name="kategorie"
					value={kategorie.name}
					bind:group={angekreuzt}
					disabled={voll && !angekreuzt.includes(kategorie.name)}
				/>
				<span><i class="punkt" style:background={kategorie.farbe}></i>{kategorie.name}</span>
			</label>
		{/each}
	</div>

	<details class="neu" bind:open={neuOffen}>
		<summary>+ Neue Kategorie</summary>
		<label class="unsichtbar" for="{id}-neu">Name der neuen Kategorie</label>
		<input
			id="{id}-neu"
			name="neueKategorie"
			maxlength={KATEGORIE_MAX}
			placeholder="z. B. Vereinsreise"
			value={neu}
			autocomplete="off"
		/>
		<p class="hinweis">Gilt danach fürs ganze Team.</p>
	</details>

	{#if fehler}
		<p class="feld-fehler" id="{id}-fehler">{fehler}</p>
	{/if}
</fieldset>

<style>
	fieldset {
		margin: 0;
		padding: 0;
		border: none;
	}

	legend {
		margin-bottom: 0.35rem;
		padding: 0;
		font-size: 0.9rem;
	}

	.anzahl {
		color: var(--c-text-grau);
		font-size: 0.8rem;
	}

	/* Schon 3 gewählt: übrige Chips blass */
	.gesperrt {
		cursor: not-allowed;
		opacity: 0.45;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.chip {
		margin: 0;
		cursor: pointer;
	}

	/* Radio-Knopf unsichtbar, aber mit Tastatur bedienbar */
	.chip input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}

	.chip span {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.3rem 0.7rem 0.3rem 0.55rem;
		border: 1px solid var(--c-rand);
		border-radius: 999px;
		background: var(--c-weiss);
		font-size: 0.85rem;
		transition: border-color 0.15s, background 0.15s;
	}

	.chip:not(.gesperrt):hover span {
		border-color: var(--c-text);
	}

	.punkt {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
	}

	.chip input:checked + span {
		border-color: var(--c-dunkel);
		background: var(--c-dunkel);
		color: var(--c-weiss);
	}

	.chip input:focus-visible + span {
		outline: 2px solid var(--c-fokus);
		outline-offset: 2px;
	}

	.ungueltig .chip span {
		border-color: var(--c-fehler);
	}

	.neu {
		margin-top: 0.6rem;
	}

	summary {
		display: inline-block;
		padding: 0.3rem 0.7rem;
		border: 1px dashed var(--c-rand);
		border-radius: 999px;
		font-size: 0.85rem;
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	.neu input {
		margin-top: 0.5rem;
		max-width: 20rem;
	}

	.hinweis {
		margin: 0.25rem 0 0;
		font-size: 0.8rem;
		color: var(--c-text-grau);
	}

	.unsichtbar {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}

	.feld-fehler {
		margin: 0.3rem 0 0;
		color: var(--c-fehler);
		font-size: 0.9rem;
	}
</style>
