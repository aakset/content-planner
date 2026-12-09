<script>
	import { page } from '$app/state';
	import KategorieEtikett from '#lib/components/KategorieEtikett.svelte';
	import { findePerson } from '#lib/config.js';
	import { erstelltText } from '#lib/datum.js';

	/**
	 * Gelbe Karte für eine Idee (Board und Ideen-Ablage).
	 * «Einplanen» öffnet das Panel im Dashboard; `woche` behält die angezeigte Woche bei.
	 * @type {{ post: import('#lib/server/posts.js').Post, woche?: string }}
	 */
	let { post, woche = '' } = $props();

	const einplanenLink = $derived(
		`/?einplanen=${post.id}${woche ? `&woche=${woche}` : ''}#einplanen`
	);

	// Nur der Vorname, wie im Mockup («von Lea»)
	const von = $derived(findePerson(post.erstelltVon, page.data.mitglieder)?.name.split(' ')[0] ?? 'unbekannt');
</script>

<article class="karte">
	<KategorieEtikett name={post.kategorie} />
	<h3>{post.titel}</h3>
	<p class="meta">von {von}, {erstelltText(post.erstelltAm)}</p>
	<a class="einplanen" href={einplanenLink}>Einplanen</a>
</article>

<style>
	.karte {
		padding: 0.9rem 1rem;
		border-radius: var(--radius-gross);
		background: var(--c-gelb);
	}

	h3 {
		margin: 0.45rem 0 0.2rem;
		font-family: var(--font-body);
		font-size: 1rem;
		font-weight: 500;
	}

	.meta {
		margin: 0 0 0.6rem;
		font-size: 0.85rem;
		color: var(--c-text-grau);
	}

	.einplanen {
		display: inline-block;
		padding: 0.25rem 0.9rem;
		border-radius: var(--radius);
		background: var(--c-weiss);
		font-size: 0.85rem;
		text-decoration: none;
	}

	.einplanen:hover {
		text-decoration: underline;
	}
</style>
