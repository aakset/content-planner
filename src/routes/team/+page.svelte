<script>
	import Avatar from '#lib/components/Avatar.svelte';

	/** @type {import('./$types').PageProps} */
	let { data } = $props();
</script>

<svelte:head>
	<title>Team · Planer</title>
</svelte:head>

<h1>{data.team?.name}</h1>

<section class="code" aria-labelledby="code-titel">
	<h2 id="code-titel">Einladungscode</h2>
	{#if data.code}
		<p class="wert">{data.code}</p>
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
		font-weight: 800;
		letter-spacing: 0.05em;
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
