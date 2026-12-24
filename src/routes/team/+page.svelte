<script>
	import { enhance } from '$app/forms';
	import Avatar from '#lib/components/Avatar.svelte';
	import { KATEGORIE_MAX } from '#lib/config.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	/** @type {import('#lib/config.js').Kategorie[]} */
	const kategorien = $derived(data.kategorien ?? []);

	// «Code kopieren» nur, wenn der Browser die Zwischenablage anbietet (ohne JavaScript: Code abschreiben)
	let kopierbar = $state(false);
	let kopiert = $state(false);
	$effect(() => {
		kopierbar = Boolean(navigator.clipboard);
	});

	async function codeKopieren() {
		if (!data.code) return;
		await navigator.clipboard.writeText(data.code);
		kopiert = true;
		setTimeout(() => (kopiert = false), 2500);
	}
</script>

<svelte:head>
	<title>Team & Einstellungen · Planer</title>
</svelte:head>

<h1>{data.team?.name}</h1>

<section class="code" aria-labelledby="code-titel">
	<h2 id="code-titel">Einladungscode</h2>
	{#if data.code}
		<div class="code-zeile">
			<p class="wert">{data.code}</p>
			{#if kopierbar}
				<button class="knopf knopf-hell kopieren" type="button" onclick={codeKopieren}>Code kopieren</button>
			{/if}
			<span class="bestaetigung" role="status">{kopiert ? 'Code kopiert.' : ''}</span>
		</div>
		<p>Gib diesen Code neuen Mitgliedern. Sie geben ihn nach der Registrierung unter «Einem Team beitreten» ein.</p>
	{:else}
		<p>Den Code für neue Mitglieder hat dein Team-Admin {data.adminName}.</p>
	{/if}
</section>

<section aria-labelledby="mitglieder-titel">
	<h2 id="mitglieder-titel">Mitglieder ({data.liste.length})</h2>
	<ul class="liste">
		{#each data.liste as person (person.id)}
			<li>
				<Avatar {person} />
				<span class="name">{person.name}{person.istIch ? ' (du)' : ''}</span>
				<span class="rolle" class:admin={person.istAdmin}>{person.istAdmin ? 'Admin' : 'Mitglied'}</span>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="kategorien-titel">
	<h2 id="kategorien-titel">Kategorien ({kategorien.length})</h2>
	<p class="erklaerung">
		Die Standard-Kategorien hat jedes Team. Eigene Kategorien könnt ihr hier oder beim Notieren hinzufügen{data.team?.istAdmin ? '; als Admin kannst du sie wieder entfernen' : ''}.
	</p>
	<ul class="kategorien">
		{#each kategorien as kategorie (kategorie.name)}
			<li class:eigen={kategorie.eigen}>
				<i class="punkt" style:background={kategorie.farbe}></i>
				{kategorie.name}
				{#if kategorie.eigen && data.team?.istAdmin}
					<form method="POST" action="?/kategorieEntfernen" use:enhance>
						<input type="hidden" name="name" value={kategorie.name} />
						<button class="entfernen" type="submit" aria-label="Kategorie {kategorie.name} entfernen">×</button>
					</form>
				{/if}
			</li>
		{/each}
	</ul>
	<form class="neu" method="POST" action="?/kategorieHinzufuegen" use:enhance novalidate>
		<label for="kategorie-name">Neue Kategorie</label>
		<div class="zeile">
			<input
				id="kategorie-name"
				name="name"
				maxlength={KATEGORIE_MAX}
				placeholder="z. B. Vereinsreise"
				value={form?.name ?? ''}
				aria-invalid={form?.kategorieFehler ? 'true' : undefined}
				aria-describedby={form?.kategorieFehler ? 'kategorie-fehler' : undefined}
			/>
			<button class="knopf knopf-hell" type="submit">Hinzufügen</button>
		</div>
		{#if form?.kategorieFehler}<p class="feld-fehler" id="kategorie-fehler">{form.kategorieFehler}</p>{/if}
	</form>
</section>

<!-- Auf schmalen Bildschirmen ist die Person in der Seitenleiste ausgeblendet: Abmelden auch hier -->
<form class="abmelden" method="POST" action="/abmelden">
	<button class="knopf knopf-hell" type="submit">Abmelden</button>
</form>

<style>
	section {
		max-width: 36rem;
		margin-bottom: 2rem;
	}

	h2 {
		font-size: 1.1rem;
	}

	.code {
		padding: 1.2rem 1.4rem;
		border-radius: var(--radius-gross);
		background: var(--c-gelb);
	}

	.code p {
		margin: 0;
	}

	.wert {
		margin-bottom: 0.4rem !important;
		font-family: var(--font-heading);
		font-size: 1.8rem;
		font-weight: 400;
		letter-spacing: 0.05em;
	}

	.code-zeile {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.8rem;
		margin-bottom: 0.4rem;
	}

	.code-zeile .wert {
		margin-bottom: 0 !important;
	}

	.kopieren {
		padding: 0.35rem 0.9rem;
		font-size: 0.9rem;
	}

	.bestaetigung {
		font-size: 0.9rem;
		color: var(--c-geplant);
	}

	.liste {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.liste li {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.7rem 0;
		border-bottom: 1px solid var(--c-spalte);
	}

	.name {
		flex: 1;
	}

	.rolle {
		padding: 0.15rem 0.6rem;
		border: 1px solid var(--c-rand);
		border-radius: 999px;
		font-size: 0.8rem;
		color: var(--c-text-grau);
	}

	.admin {
		border-color: var(--c-dunkel);
		background: var(--c-dunkel);
		color: var(--c-weiss);
	}

	.erklaerung {
		margin: 0 0 0.8rem;
		font-size: 0.9rem;
		color: var(--c-text-grau);
	}

	.kategorien {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0 0 1rem;
		padding: 0;
		list-style: none;
	}

	.kategorien li {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.25rem 0.65rem 0.25rem 0.55rem;
		border: 1px solid var(--c-rand);
		border-radius: 999px;
		font-size: 0.85rem;
	}

	.kategorien li.eigen {
		border-style: dashed;
	}

	.punkt {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
	}

	.kategorien form {
		display: inline;
		margin: 0;
	}

	.entfernen {
		padding: 0 0.1rem;
		border: none;
		background: none;
		font: inherit;
		font-size: 1rem;
		line-height: 1;
		color: var(--c-text-grau);
		cursor: pointer;
	}

	.entfernen:hover {
		color: var(--c-fehler);
	}

	.zeile {
		display: flex;
		gap: 0.5rem;
	}

	.zeile input {
		max-width: 18rem;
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

	/* Am Desktop steht «Abmelden» schon in der Seitenleiste */
	.abmelden {
		display: none;
		margin: 0;
	}

	@media (max-width: 800px) {
		.abmelden {
			display: block;
		}
	}
</style>
