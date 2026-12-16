<script>
	import { page } from '$app/state';
	import { KATEGORIE_MAX } from '#lib/config.js';

	/**
	 * Auswahl der Kategorie als farbige Chips (Radio-Buttons) und «+ Neue Kategorie».
	 * Eine neu eingetippte Kategorie hat Vorrang; der Server legt sie beim Speichern im Team an.
	 * `<details>` klappt das Eingabefeld auch ohne JavaScript auf.
	 * `id`: Vorsilbe für die IDs, falls das Formular zweimal auf der Seite steht (Seite und Fenster).
	 * @type {{ gewaehlt: string, neu?: string, fehler?: string, id?: string }}
	 */
	let { gewaehlt, neu = '', fehler, id = 'kategorie' } = $props();

	/** @type {import('#lib/config.js').Kategorie[]} */
	const kategorien = $derived(page.data.kategorien ?? []);
	// Eine Kategorie, die es im Team nicht mehr gibt, bleibt für diesen Post wählbar
	const liste = $derived(
		gewaehlt && !kategorien.some((k) => k.name === gewaehlt)
			? [...kategorien, { name: gewaehlt, farbe: '#9EA2A9' }]
			: kategorien
	);
</script>

<fieldset class:ungueltig={fehler} aria-describedby={fehler ? `${id}-fehler` : undefined}>
	<legend>Kategorie</legend>
	<div class="chips">
		{#each liste as kategorie (kategorie.name)}
			<label class="chip">
				<input type="radio" name="kategorie" value={kategorie.name} checked={gewaehlt === kategorie.name} />
				<span><i class="punkt" style:background={kategorie.farbe}></i>{kategorie.name}</span>
			</label>
		{/each}
	</div>

	<details class="neu" open={neu !== ''}>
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

	.chip:hover span {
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
