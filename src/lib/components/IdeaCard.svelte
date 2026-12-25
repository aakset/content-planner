<script>
	import { page } from '$app/state';
	import { ohneMeldung } from '#lib/adresse.js';
	import KategorieEtiketten from '#lib/components/KategorieEtiketten.svelte';
	import { findePerson } from '#lib/config.js';
	import { erstelltText } from '#lib/datum.js';

	/**
	 * Gelbe Karte für eine Idee (Board und Ideen-Ablage).
	 * «Einplanen» öffnet das Panel im Dashboard; `woche` behält die angezeigte Woche bei.
	 * Der Titel öffnet die Bearbeiten-Seite (ändern oder löschen), danach zurück auf diese Seite.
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
	<KategorieEtiketten namen={post.kategorien} />
	<h3><a class="titel" href="/posts/{post.id}?zurueck={encodeURIComponent(ohneMeldung(page.url))}">{post.titel}</a></h3>
	<p class="meta">von {von}, {erstelltText(post.erstelltAm)}</p>
	<a class="einplanen" href={einplanenLink}>Einplanen</a>
</article>

<style>
	.karte {
		padding: 0.9rem 1rem;
		border-radius: var(--radius-gross);
		background: var(--c-gelb);
		transition:
			transform var(--dauer) var(--kurve),
			box-shadow var(--dauer) var(--kurve);
	}

	.karte:hover {
		box-shadow: var(--schatten-hoch);
		transform: translateY(-2px);
	}

	h3 {
		margin: 0.45rem 0 0.2rem;
		font-family: var(--font-heading);
		font-size: 0.95rem;
		font-weight: 400;
	}

	.titel {
		color: inherit;
		text-decoration: none;
	}

	.titel:hover,
	.titel:focus-visible {
		text-decoration: underline;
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

	.einplanen {
		transition: background var(--dauer), color var(--dauer);
	}

	.einplanen:hover {
		background: var(--c-dunkel);
		color: var(--c-weiss);
	}
</style>
