<script>
	import { page } from '$app/state';
	import { ohneMeldung } from '#lib/adresse.js';
	import Avatar from '#lib/components/Avatar.svelte';
	import KategorieEtiketten from '#lib/components/KategorieEtiketten.svelte';
	import { findePerson, istVergessen, PLATTFORMEN, STATUS } from '#lib/config.js';

	/**
	 * Kleine Karte für einen Post im Wochenraster: Plattform-Streifen, Uhrzeit und Plattform, Titel,
	 * Status mit farbigem Punkt und zuständige Person. Ein Klick öffnet die Bearbeiten-Seite.
	 * @type {{ post: import('#lib/server/posts.js').Post }}
	 */
	let { post } = $props();

	const plattform = $derived(PLATTFORMEN.find((p) => p.id === post.plattform));
	const status = $derived(STATUS.find((s) => s.id === post.status));
	const person = $derived(findePerson(post.zustaendig, page.data.mitglieder));
	// Tag vorbei, aber nicht veröffentlicht (heute kommt vom Server, Schweizer Zeit)
	const vergessen = $derived(istVergessen(post, page.data.heute ?? ''));
</script>

<a
	class="karte"
	class:instagram={post.plattform === 'instagram'}
	class:tiktok={post.plattform === 'tiktok'}
	class:veroeffentlicht={post.status === 'veroeffentlicht'}
	href="/posts/{post.id}?zurueck={encodeURIComponent(ohneMeldung(page.url))}"
>
	<div class="kopf">
		<!-- Uhrzeit vorne, damit man die Posts eines Tages auf einen Blick ordnen kann (Evaluation S-4) -->
		<span class="plattform">
			{#if post.uhrzeit}<span class="zeit">{post.uhrzeit}</span>{/if}
			{plattform?.name ?? ''}
		</span>
		{#if person}
			<Avatar {person} />
		{/if}
	</div>
	<span class="titel">{post.titel}</span>
	<KategorieEtiketten namen={post.kategorien} kompakt />
	<span class="status status-{post.status}">{status?.name ?? ''}</span>
	{#if vergessen}<span class="vergessen">⚠ Noch nicht veröffentlicht?</span>{/if}
</a>

<style>
	.vergessen {
		font-size: 0.75rem;
		font-weight: 600;
		line-height: 1.25;
		color: var(--c-fehler);
	}

	.karte {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding: 0.5rem 0.6rem 0.5rem 0.75rem;
		border-left: 5px solid var(--c-rand);
		border-radius: var(--radius);
		background: var(--c-weiss);
		text-decoration: none;
		box-shadow: 0 1px 2px rgb(0 0 0 / 0.06);
	}

	.karte {
		transition:
			transform var(--dauer) var(--kurve),
			box-shadow var(--dauer) var(--kurve);
	}

	/* Leicht anheben beim Darüberfahren */
	.karte:hover {
		box-shadow: var(--schatten-hoch);
		transform: translateY(-2px);
	}

	.instagram {
		border-left-color: var(--c-instagram);
	}

	.tiktok {
		border-left-color: var(--c-tiktok);
	}

	/* Veröffentlicht: zurückgenommen ohne weissen Hintergrund und Schatten.
	   Keine Transparenz, damit die Schrift lesbar bleibt (Kontrast, Lighthouse) */
	.veroeffentlicht {
		background: transparent;
		box-shadow: inset 0 0 0 1px var(--c-rand);
	}

	.kopf {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.25rem;
	}

	.plattform,
	.status {
		font-size: 0.7rem;
		color: var(--c-text-grau);
	}

	.zeit {
		display: block;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--c-text);
	}

	.titel {
		font-size: 0.9rem;
		font-weight: 500;
		/* Schmale Spalten: lange Wörter mit Trennstrich umbrechen (Sprache aus <html lang="de-CH">) */
		hyphens: auto;
		overflow-wrap: break-word;
	}

	/* Farbiger Punkt vor dem Status */
	.status::before {
		content: '';
		display: inline-block;
		width: 0.55rem;
		height: 0.55rem;
		margin-right: 0.3rem;
		border-radius: 50%;
		background: var(--c-rand);
	}

	.status-in_arbeit::before {
		background: var(--c-in-arbeit);
	}

	.status-geplant::before {
		background: var(--c-geplant);
	}

	.status-veroeffentlicht::before {
		background: var(--c-dunkel);
	}
</style>
