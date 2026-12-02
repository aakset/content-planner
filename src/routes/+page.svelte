<script>
	import WochenTag from '#lib/components/WochenTag.svelte';
	import WochenPost from '#lib/components/WochenPost.svelte';
	import IdeaCard from '#lib/components/IdeaCard.svelte';
	import EinplanenPanel from '#lib/components/EinplanenPanel.svelte';
	import { AKTUELLE_PERSON } from '#lib/config.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	// Panel «Post einplanen»: nach einem Fehler die eingegebenen Werte, sonst die Idee
	// mit «In Arbeit» und der angemeldeten Person vorgewählt (wie im Mockup)
	const panelForm = $derived(form?.id === data.einplanen?.id ? form : null);
	const panelWerte = $derived(
		panelForm?.werte ??
			(data.einplanen && {
				...data.einplanen,
				status: 'in_arbeit',
				zustaendig: AKTUELLE_PERSON.id
			})
	);

	// Platzhalter «Post landet hier»: das Datum, das gerade im Panel steht
	let eingabe = $state({ id: '', datum: '' });
	const platzhalterDatum = $derived(
		!data.einplanen ? '' : eingabe.id === data.einplanen.id ? eingabe.datum : (panelWerte?.datum ?? '')
	);

	// Einzahl/Mehrzahl, z. B. «1 Post» und «3 Posts»
	const z = $derived(data.zahlen);
	const satz = $derived(
		`Diese Woche ${z.geplant === 1 ? 'ist 1 Post' : `sind ${z.geplant} Posts`} geplant, ` +
			`${z.inArbeit} in Arbeit und ${z.ideen} ${z.ideen === 1 ? 'Idee' : 'Ideen'} in der Ablage.`
	);
</script>

<svelte:head>
	<title>Dashboard · Planer</title>
</svelte:head>

<header class="begruessung">
	<h1>{data.gruss}</h1>
	<p>{satz}</p>
</header>

<div class="dashboard">
	<div class="woche">
		<nav class="wochenwahl" aria-label="Woche wählen">
			<a class="knopf knopf-hell" href="/?woche={data.woche.vorher}">‹ Vorherige Woche</a>
			<h2>{data.woche.titel}</h2>
			<a class="knopf knopf-hell" href="/?woche={data.woche.nachher}">Nächste Woche ›</a>
			{#if !data.woche.istAktuell}
				<a class="aktuell" href="/">Zur aktuellen Woche</a>
			{/if}
		</nav>

		<div class="raster">
			{#each data.tage as tag (tag.datum)}
				<WochenTag
					wochentag={tag.wochentag}
					tag={tag.tag}
					heute={tag.heute}
					platzhalter={tag.datum === platzhalterDatum}
				>
					{#each tag.posts as post (post.id)}
						<WochenPost {post} />
					{/each}
				</WochenTag>
			{/each}
		</div>
	</div>

	{#if data.einplanen && panelWerte}
		<!-- Das Panel ersetzt die Ideen-Ablage, solange eine Idee eingeplant wird (Mockup S. 4) -->
		<EinplanenPanel
			idee={data.einplanen}
			werte={panelWerte}
			fehler={panelForm?.fehler ?? {}}
			woche={data.woche.montag}
			ondatum={(datum) => (eingabe = { id: data.einplanen?.id ?? '', datum })}
		/>
	{:else}
		<aside class="ablage">
			<h2>Ideen-Ablage</h2>
			{#each data.neuesteIdeen as idee (idee.id)}
				<IdeaCard post={idee} woche={data.woche.montag} />
			{:else}
				<p class="leer">Noch keine Ideen in der Ablage.</p>
			{/each}
			{#if z.ideen > 1}
				<a class="knopf knopf-hell alle" href="/board">Alle {z.ideen} Ideen ansehen</a>
			{:else if z.ideen === 1}
				<a class="knopf knopf-hell alle" href="/board">Zum Ideen-Board</a>
			{/if}
		</aside>
	{/if}
</div>

<style>
	.begruessung {
		margin-bottom: 2rem;
	}

	.begruessung p {
		margin: 0;
	}

	.dashboard {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 17rem;
		gap: 1.5rem;
		align-items: start;
	}

	.wochenwahl {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.wochenwahl h2 {
		margin: 0;
		font-size: 1.1rem;
	}

	.wochenwahl .knopf {
		padding: 0.35rem 0.8rem;
		font-size: 0.9rem;
		font-weight: 500;
	}

	.aktuell {
		font-size: 0.9rem;
	}

	.raster {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 0.5rem;
	}

	.ablage {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.ablage h2 {
		margin: 0;
		font-size: 1.3rem;
	}

	.leer {
		margin: 0;
		color: var(--c-text-grau);
	}

	.alle {
		align-self: flex-start;
		border-color: var(--c-rand);
		border-radius: 999px;
		font-weight: 500;
	}

	/* Mittlere Breite: Ideen-Ablage unter das Raster */
	@media (max-width: 1200px) {
		.dashboard {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	/* Schmalere Bildschirme: Tage untereinander (7 Spalten wären zu eng) */
	@media (max-width: 1000px) {
		.raster {
			grid-template-columns: minmax(0, 1fr);
		}

		/* Wochentitel über die ganze Breite, Knöpfe darunter nebeneinander */
		.wochenwahl h2 {
			order: -1;
			flex-basis: 100%;
		}
	}
</style>
