<script>
	import { enhance } from '$app/forms';
	import { beforeNavigate } from '$app/navigation';
	import ChipAuswahl from '#lib/components/ChipAuswahl.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import KategorieAuswahl from '#lib/components/KategorieAuswahl.svelte';
	import { naechsterStatus, PLATTFORMEN, STATUS } from '#lib/config.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	const istIdee = $derived(data.post.status === 'idee');
	// Für «Weiter zu …»: nächste Stufe nach dem gespeicherten Status (bei Ideen und Veröffentlicht keine)
	const naechster = $derived(naechsterStatus(data.post.status));

	// Nach einem Fehler die eingegebenen Werte zeigen, sonst die gespeicherten.
	// Beim Einplanen einer Idee sind «In Arbeit» und die aktuelle Person vorgewählt.
	const werte = $derived(
		form?.werte ?? {
			...data.post,
			status: istIdee ? 'in_arbeit' : data.post.status,
			zustaendig: data.post.zustaendig || (data.konto?.id ?? '')
		}
	);
	const fehler = $derived(form?.fehler ?? {});

	// Warnung beim Verlassen (S-2): sobald ein Feld geändert wurde und noch nicht gespeichert ist.
	// «Abbrechen» verwirft bewusst und fragt nicht nach.
	let geaendert = $state(false);
	let sendet = false;
	let verwerfen = false;

	beforeNavigate(({ type, cancel }) => {
		if (!geaendert || sendet || verwerfen) return;
		if (type === 'leave') {
			cancel(); // Tab schliessen oder neu laden: Der Browser zeigt seine eigene Rückfrage
		} else if (!confirm('Deine Änderungen sind noch nicht gespeichert. Seite trotzdem verlassen?')) {
			cancel();
		}
	});

	/** @type {import('$app/forms').SubmitFunction} */
	function speichern() {
		sendet = true;
		return async ({ result, update }) => {
			await update(); // kann auch bei einem Fehler die Adresse wechseln, darum zuerst
			// Bei einem Fehler bleibt das Formular mit den Eingaben stehen, die Warnung gilt weiter
			if (result.type === 'failure' || result.type === 'error') sendet = false;
		};
	}

	/** @type {import('$app/forms').SubmitFunction} */
	function fragenVorLoeschen({ cancel }) {
		if (!confirm('Willst du diesen Post wirklich löschen?')) {
			cancel();
			return;
		}
		sendet = true;
	}
</script>

<svelte:head>
	<title>{istIdee ? 'Post einplanen' : 'Post bearbeiten'} · Planer</title>
</svelte:head>

<h1>{istIdee ? 'Post einplanen' : 'Post bearbeiten'}</h1>

{#if fehler.allgemein}
	<Meldung art="fehler">{fehler.allgemein}</Meldung>
{/if}

<div class="rahmen">
	<!-- novalidate: die Prüfung macht der Server, damit überall dieselben Meldungen erscheinen -->
	<form method="POST" action="?/speichern" use:enhance={speichern} novalidate oninput={() => (geaendert = true)} onchange={() => (geaendert = true)}>
		<input type="hidden" name="zurueck" value={data.zurueck} />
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
					value={werte.datum}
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
				{#each data.mitglieder as person (person.id)}
					<option value={person.id}>{person.name}</option>
				{/each}
			</select>
			{#if fehler.zustaendig}<p class="feld-fehler" id="zustaendig-fehler">{fehler.zustaendig}</p>{/if}
		</div>

		<div class="feld">
			<ChipAuswahl name="plattform" legende="Plattform" optionen={PLATTFORMEN} gewaehlt={werte.plattform} fehler={fehler.plattform} />
		</div>

		<div class="feld">
			<ChipAuswahl name="status" legende="Status" optionen={STATUS} gewaehlt={werte.status} fehler={fehler.status} />
		</div>

		<div class="feld">
			<KategorieAuswahl gewaehlt={werte.kategorien} neu={String((form && 'neueKategorie' in form && form.neueKategorie) || '')} fehler={fehler.kategorien} />
		</div>

		<div class="feld">
			<label for="notiz">Notiz (optional)</label>
			<textarea
				id="notiz"
				name="notiz"
				rows="3"
				maxlength="500"
				value={werte.notiz}
				aria-invalid={fehler.notiz ? 'true' : undefined}
				aria-describedby={fehler.notiz ? 'notiz-fehler' : undefined}
			></textarea>
			{#if fehler.notiz}<p class="feld-fehler" id="notiz-fehler">{fehler.notiz}</p>{/if}
		</div>

		<div class="aktionen">
			<button class="knopf" type="submit">{istIdee ? 'Post einplanen' : 'Änderungen speichern'}</button>
			{#if naechster}
				<!-- formaction: schickt dasselbe Formular an die Action «weiter» statt «speichern» -->
				<button class="knopf knopf-hell" type="submit" formaction="?/weiter">Weiter zu {naechster.name}</button>
			{/if}
			<a href={data.zurueck} onclick={() => (verwerfen = true)}>Abbrechen</a>
		</div>
	</form>

	<!-- Eigenes Formular, damit «Löschen» nicht die Felder oben mitschickt -->
	<form method="POST" action="?/loeschen" use:enhance={fragenVorLoeschen} class="loeschen">
		<input type="hidden" name="zurueck" value={data.zurueck} />
		<button class="knopf knopf-hell" type="submit">Löschen</button>
	</form>
</div>

<style>
	.rahmen {
		max-width: 32rem;
		padding: 1.5rem;
		border: 1px solid var(--c-text);
		border-radius: var(--radius-gross);
	}

	.feld {
		margin-bottom: 1.2rem;
	}

	.zwei-spalten {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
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

	.aktionen {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.2rem;
	}

	.loeschen {
		margin-top: 1.5rem;
		padding-top: 1rem;
		border-top: 1px solid var(--c-rand);
	}

	.loeschen .knopf {
		border-color: var(--c-fehler);
		color: var(--c-fehler);
	}
</style>
