<script>
	import { page } from '$app/state';
	import Avatar from '#lib/components/Avatar.svelte';
	import { ideeFensterOeffnen } from '#lib/ideeFenster.svelte.js';

	// Angemeldete Person und Team kommen aus +layout.server.js
	const konto = $derived(page.data.konto);
	const team = $derived(page.data.team);

	const links = [
		// Namen nach dem Inhalt (Evaluation I-1, I-2)
		{ href: '/', text: 'Wochenplan' },
		{ href: '/board', text: 'Alle Posts' },
		{ href: '/team', text: 'Team & Einstellungen' }
	];

	/**
	 * Ist der Link die aktuelle Seite? Das Dashboard nur bei genau «/».
	 * @param {string} href
	 */
	function istAktiv(href) {
		const pfad = page.url.pathname;
		return href === '/' ? pfad === '/' : pfad.startsWith(href);
	}
</script>

<aside class="sidebar">
	<a class="logo" href="/">Planer</a>

	<div class="team">
		<span class="team-label">Team</span>
		<span>{team?.name}</span>
	</div>

	<nav aria-label="Hauptnavigation">
		{#each links as link (link.href)}
			<a href={link.href} class:aktiv={istAktiv(link.href)} aria-current={istAktiv(link.href) ? 'page' : undefined}>
				{link.text}
			</a>
		{/each}
	</nav>

	<!-- Öffnet mit JavaScript ein Fenster; ohne JavaScript die Seite /ideen/neu -->
	<a class="knopf knopf-gelb neu" href="/ideen/neu" onclick={ideeFensterOeffnen}>+ Idee notieren</a>

	<div class="person">
		{#if konto?.initialen}
			<Avatar person={konto} gross />
		{/if}
		<div class="wer">
			<!-- Eigener Name führt zum Profil (Evaluation I-6) -->
			<a class="profil" href="/team#profil" title="Profil bearbeiten">{konto?.name}</a>
			<!-- Abmelden ist ein Formular (POST), damit kein Link aus Versehen abmeldet -->
			<form method="POST" action="/abmelden">
				<button class="abmelden" type="submit">Abmelden</button>
			</form>
		</div>
	</div>
</aside>

<style>
	.sidebar {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 2rem 1.5rem 1.5rem;
		background: var(--c-dunkel);
		color: var(--c-weiss);
	}

	.logo {
		font-family: var(--font-heading);
		font-weight: 400;
		font-size: 1.4rem;
		text-decoration: none;
	}

	.team {
		display: flex;
		flex-direction: column;
		padding: 0.6rem 0.8rem;
		/* Nur Text, kein Kasten: sah sonst aus wie ein aktiver Menüpunkt (Evaluation I-3) */
		padding: 0 0 0.8rem;
		border-bottom: 1px solid var(--c-rand);
	}

	nav {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	nav a {
		padding: 0.6rem 0.8rem;
		border-radius: var(--radius);
		color: rgb(255 255 255 / 0.75);
		text-decoration: none;
	}

	nav a:hover {
		color: var(--c-weiss);
	}

	nav a.aktiv {
		background: var(--c-dunkel-aktiv);
		box-shadow: inset 4px 0 0 var(--c-gelb);
		color: var(--c-weiss);
	}

	/* Knopf und Person nach unten schieben */
	.neu {
		margin-top: auto;
	}

	.person {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding-top: 1rem;
		border-top: 1px solid var(--c-rand);
	}

	.wer {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.2rem;
	}

	.profil {
		color: var(--c-weiss);
		text-decoration: none;
	}

	.profil:hover {
		text-decoration: underline;
	}

	.wer form {
		margin: 0;
	}

	.abmelden {
		padding: 0;
		border: none;
		background: none;
		color: rgb(255 255 255 / 0.75);
		font: inherit;
		font-size: 0.85rem;
		text-decoration: underline;
		cursor: pointer;
	}

	.abmelden:hover {
		color: var(--c-weiss);
	}

	/* Schmale Fenster: Seitenleiste wird zur Leiste oben */
	@media (max-width: 800px) {
		.sidebar {
			flex-direction: row;
			flex-wrap: wrap;
			align-items: center;
			padding: 1rem;
		}

		.team,
		.person {
			display: none;
		}

		nav {
			flex-direction: row;
		}

		.neu {
			margin-top: 0;
			margin-left: auto;
		}
	}
</style>
