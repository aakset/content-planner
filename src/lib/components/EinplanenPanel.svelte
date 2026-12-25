<script>
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import ChipAuswahl from '#lib/components/ChipAuswahl.svelte';
	import KategorieEtiketten from '#lib/components/KategorieEtiketten.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { findePerson, PLATTFORMEN, STATUS_EINPLANEN } from '#lib/config.js';
	import { erstelltText } from '#lib/datum.js';

	/**
	 * Formular «Post einplanen» an Stelle der Ideen-Ablage (Mockup S. 4).
	 * @type {{
	 *   idee: import('#lib/server/posts.js').Post,
	 *   werte: import('#lib/server/pruefung.js').PostWerte,
	 *   fehler: import('#lib/server/pruefung.js').Fehler,
	 *   woche: string,
	 *   ondatum: (datum: string) => void,
	 *   datum?: string
	 * }}
	 * `woche`: Montag der angezeigten Woche (für «Abbrechen» und die Adresse des Formulars).
	 * `ondatum`: meldet das gewählte Datum, damit das Raster den Platzhalter zeigen kann.
	 * `datum`: Datum, das im Raster per «Hier einplanen» gewählt wurde (sonst `werte.datum`).
	 */
	let { idee, werte, fehler, woche, ondatum, datum } = $props();

	const von = $derived(findePerson(idee.erstelltVon, page.data.mitglieder)?.name.split(' ')[0] ?? 'unbekannt');
</script>

<section class="panel" id="einplanen" aria-labelledby="einplanen-titel">
	<div class="idee">
		<h2 id="einplanen-titel">{idee.titel}</h2>
		<div class="meta"><KategorieEtiketten namen={idee.kategorien} /> <span>von {von}, {erstelltText(idee.erstelltAm)}</span></div>
		<!-- Notiz der Idee beim Einplanen sichtbar (Evaluation S-6) -->
		{#if idee.notiz}<p class="notiz">{idee.notiz}</p>{/if}
	</div>

	<!-- Die Adresse behält Idee und Woche, damit das Panel bei Fehlern offen bleibt -->
	<form
		method="POST"
		action="?/einplanen&einplanen={idee.id}&woche={woche}"
		use:enhance
		novalidate
	>
		<input type="hidden" name="id" value={idee.id} />

		{#if fehler.allgemein}
			<Meldung art="fehler">{fehler.allgemein}</Meldung>
		{/if}

		<div class="feld">
			<label for="titel">Titel des Posts</label>
			<input
				id="titel"
				name="titel"
				maxlength="100"
				value={werte.titel}
				aria-invalid={fehler.titel ? 'true' : undefined}
				aria-describedby={fehler.titel ? 'titel-fehler' : undefined}
			/>
			{#if fehler.titel}<p class="feld-fehler" id="titel-fehler">{fehler.titel}</p>{/if}
		</div>

		<div class="zwei-spalten">
			<div class="feld">
				<label for="datum">Datum</label>
				<input
					id="datum"
					name="datum"
					type="date"
					value={datum ?? werte.datum}
					oninput={(e) => ondatum(e.currentTarget.value)}
					aria-invalid={fehler.datum ? 'true' : undefined}
					aria-describedby={fehler.datum ? 'datum-fehler' : undefined}
				/>
				{#if fehler.datum}<p class="feld-fehler" id="datum-fehler">{fehler.datum}</p>{/if}
			</div>
			<div class="feld">
				<label for="uhrzeit">Uhrzeit</label>
				<input
					id="uhrzeit"
					name="uhrzeit"
					type="time"
					value={werte.uhrzeit}
					aria-invalid={fehler.uhrzeit ? 'true' : undefined}
					aria-describedby={fehler.uhrzeit ? 'uhrzeit-fehler' : undefined}
				/>
				{#if fehler.uhrzeit}<p class="feld-fehler" id="uhrzeit-fehler">{fehler.uhrzeit}</p>{/if}
			</div>
		</div>

		<div class="feld">
			<label for="zustaendig">Zuständig</label>
			<select
				id="zustaendig"
				name="zustaendig"
				value={werte.zustaendig}
				aria-invalid={fehler.zustaendig ? 'true' : undefined}
				aria-describedby={fehler.zustaendig ? 'zustaendig-fehler' : undefined}
			>
				<option value="">–</option>
				{#each page.data.mitglieder as person (person.id)}
					<option value={person.id}>{person.name}</option>
				{/each}
			</select>
			{#if fehler.zustaendig}<p class="feld-fehler" id="zustaendig-fehler">{fehler.zustaendig}</p>{/if}
		</div>

		<div class="feld">
			<ChipAuswahl name="plattform" legende="Plattform" optionen={PLATTFORMEN} gewaehlt={werte.plattform} fehler={fehler.plattform} />
		</div>

		<div class="feld">
			<ChipAuswahl name="status" legende="Status" optionen={STATUS_EINPLANEN} gewaehlt={werte.status} fehler={fehler.status} />
		</div>

		<button class="knopf breit" type="submit">Post einplanen</button>
		<a class="abbrechen" href="/?woche={woche}">Abbrechen</a>
	</form>
</section>

<style>
	.panel {
		animation: aufklappen var(--dauer-lang) var(--kurve);
		border: 1px solid var(--c-text);
		border-radius: var(--radius-gross);
		background: var(--c-weiss);
		overflow: hidden;
	}

	@keyframes aufklappen {
		from {
			opacity: 0;
			transform: translateX(12px);
		}
	}

	.idee {
		padding: 0.9rem 1rem;
		background: var(--c-gelb);
	}

	h2 {
		margin: 0 0 0.2rem;
		font-size: 1.15rem;
	}

	.notiz {
		margin: 0.5rem 0 0;
		font-size: 0.9rem;
		white-space: pre-line;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		margin: 0;
		font-size: 0.85rem;
		color: var(--c-text-grau);
	}

	form {
		display: flex;
		flex-direction: column;
		padding: 1rem;
	}

	.feld {
		margin-bottom: 1rem;
	}

	/* Datum und Uhrzeit: im schmalen Panel neben der Woche untereinander,
	   wenn das Panel breiter ist (unter der Woche) nebeneinander */
	.panel {
		container-type: inline-size;
	}

	.zwei-spalten {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		column-gap: 0.75rem;
	}

	@container (min-width: 22rem) {
		.zwei-spalten {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		}
	}

	.zwei-spalten input {
		width: 100%;
		min-width: 0;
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

	.breit {
		width: 100%;
	}

	.abbrechen {
		align-self: center;
		margin-top: 0.75rem;
		color: var(--c-text-grau);
	}
</style>
