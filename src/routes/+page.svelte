<script>
	import WochenTag from '#lib/components/WochenTag.svelte';
	import WochenPost from '#lib/components/WochenPost.svelte';
	import IdeaCard from '#lib/components/IdeaCard.svelte';
	import EinplanenPanel from '#lib/components/EinplanenPanel.svelte';
	import ErsteSchritte from '#lib/components/ErsteSchritte.svelte';
	import { onMount } from 'svelte';
	import { ideeFensterOeffnen } from '#lib/ideeFenster.svelte.js';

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
				zustaendig: data.konto?.id ?? ''
			})
	);

	// «Erste Schritte» bis Idee, eingeplanter Post und ein zweites Mitglied da sind
	const schritte = $derived({ ...data.ersteSchritte, team: data.mitglieder.length > 1 });
	const ersteSchritteZeigen = $derived(!(schritte.idee && schritte.eingeplant && schritte.team));

	// Platzhalter «Post landet hier»: das Datum, das gerade im Panel steht
	let eingabe = $state({ id: '', datum: '' });

	// «Hier einplanen» im Raster: setzt das Datum im Panel und springt zur Uhrzeit.
	// Nur mit JavaScript; ohne JavaScript wird das Datum im Panel eingetippt.
	let bereit = $state(false);
	onMount(() => (bereit = true));

	/** @param {string} datum */
	function tagWaehlen(datum) {
		if (!data.einplanen) return;
		eingabe = { id: data.einplanen.id, datum };
		document.getElementById('uhrzeit')?.focus();
	}
	const platzhalterDatum = $derived(
		!data.einplanen ? '' : eingabe.id === data.einplanen.id ? eingabe.datum : (panelWerte?.datum ?? '')
	);

	// Einzahl/Mehrzahl, z. B. «1 Post» und «3 Posts»
	const z = $derived(data.zahlen);
	const satz = $derived(
		`Diese Woche ${z.geplant === 1 ? 'ist 1 Post' : `sind ${z.geplant} Posts`} geplant, ` +
			`${z.inArbeit} in Arbeit und ${z.ideen} ${z.ideen === 1 ? 'Idee' : 'Ideen'} in der Ablage.`
	);
	// Vergessene Posts (Tag vorbei, nicht veröffentlicht): eigener Satz, nur wenn es welche gibt
	const vergessenSatz = $derived(
		z.vergessen === 0
			? ''
			: `${z.vergessen === 1 ? '1 Post ist' : `${z.vergessen} Posts sind`} schon vorbei, aber noch nicht als veröffentlicht markiert.`
	);
</script>

<svelte:head>
	<title>Wochenplan · Planer</title>
</svelte:head>

<header class="begruessung">
	<h1>{data.gruss}</h1>
	<p>{satz}</p>
	{#if vergessenSatz}
		<p class="vergessen">⚠ {vergessenSatz} <a href="/board">In «Alle Posts» nachführen</a></p>
	{/if}
</header>

{#if ersteSchritteZeigen}
	<ErsteSchritte
		idee={schritte.idee}
		eingeplant={schritte.eingeplant}
		team={schritte.team}
		einplanenLink={schritte.ersteIdee ? `/?einplanen=${schritte.ersteIdee}&woche=${data.woche.montag}#einplanen` : null}
		istAdmin={data.team?.istAdmin ?? false}
	/>
{/if}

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
					waehlen={data.einplanen && bereit ? () => tagWaehlen(tag.datum) : undefined}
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
			datum={eingabe.id === data.einplanen.id ? eingabe.datum : undefined}
		/>
	{:else}
		<aside class="ablage">
			<h2>Ideen-Ablage</h2>
			{#each data.neuesteIdeen as idee (idee.id)}
				<IdeaCard post={idee} woche={data.woche.montag} />
			{:else}
				<div class="leer">
					<p>Noch keine Ideen in der Ablage.</p>
					<a class="knopf knopf-gelb" href="/ideen/neu" onclick={ideeFensterOeffnen}>+ Idee notieren</a>
				</div>
			{/each}
			{#if z.ideen > 1}
				<a class="knopf knopf-hell alle" href="/board">Alle {z.ideen} Ideen ansehen</a>
			{:else if z.ideen === 1}
				<a class="knopf knopf-hell alle" href="/board">Alle Posts ansehen</a>
			{/if}
		</aside>
	{/if}
</div>

<style>
	.vergessen {
		margin-top: 0.3rem;
		color: var(--c-fehler);
		font-weight: 600;
	}

	.vergessen a {
		color: inherit;
	}

	.begruessung {
		margin-bottom: 2rem;
	}

	.begruessung p {
		margin: 0;
	}

	.dashboard {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 16rem;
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
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.6rem;
		padding: 1rem;
		border: 1.5px dashed var(--c-rand);
		border-radius: var(--radius-gross);
		color: var(--c-text-grau);
	}

	.leer p {
		margin: 0;
	}

	.alle {
		align-self: flex-start;
		border-color: var(--c-rand);
		border-radius: 999px;
		font-weight: 500;
	}

	/* Mittlere Breite: Ideen-Ablage unter das Raster; die Tage sind dafür weniger hoch,
	   damit die Ablage auf einem Laptop ohne Scrollen sichtbar beginnt (Evaluation S-8) */
	@media (max-width: 1200px) {
		.dashboard {
			grid-template-columns: minmax(0, 1fr);
		}

		.raster :global(.tag) {
			min-height: 12rem;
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
