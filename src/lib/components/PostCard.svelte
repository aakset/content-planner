<script>
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import Avatar from '#lib/components/Avatar.svelte';
	import KategorieEtiketten from '#lib/components/KategorieEtiketten.svelte';
	import { findePerson, istVergessen, naechsterStatus, PLATTFORMEN } from '#lib/config.js';
	import { kurzDatum } from '#lib/datum.js';

	/**
	 * Karte für einen eingeplanten Post im Board. Der farbige Streifen links zeigt die Plattform.
	 * Ein Klick auf den oberen Teil öffnet die Bearbeiten-Seite, darunter steht «Weiter zu …».
	 * Die Karte lässt sich in eine andere Spalte ziehen; `ziehen` meldet Anfang (Post) und Ende (null).
	 * @type {{ post: import('#lib/server/posts.js').Post, ziehen?: (post: import('#lib/server/posts.js').Post | null) => void }}
	 */
	let { post, ziehen } = $props();

	let gezogen = $state(false);

	/** @param {DragEvent} event */
	function start(event) {
		// Die ganze Karte als Vorschau am Mauszeiger, nicht der Link darin (Evaluation I-4)
		const karte = /** @type {HTMLElement} */ (event.currentTarget);
		const rahmen = karte.getBoundingClientRect();
		event.dataTransfer?.setDragImage(karte, event.clientX - rahmen.left, event.clientY - rahmen.top);
		if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer?.setData('text/plain', post.id);
		gezogen = true;
		ziehen?.(post);
	}

	function ende() {
		gezogen = false;
		ziehen?.(null);
	}

	const plattform = $derived(PLATTFORMEN.find((p) => p.id === post.plattform));
	// Mitglieder des Teams kommen aus +layout.server.js
	const person = $derived(findePerson(post.zustaendig, page.data.mitglieder));
	const naechster = $derived(naechsterStatus(post.status));
	// Tag vorbei, aber nicht veröffentlicht (heute kommt vom Server, Schweizer Zeit)
	const vergessen = $derived(istVergessen(post, page.data.heute ?? ''));
</script>

<article
	class="karte"
	class:instagram={post.plattform === 'instagram'}
	class:tiktok={post.plattform === 'tiktok'}
	class:veroeffentlicht={post.status === 'veroeffentlicht'}
	class:gezogen
	draggable="true"
	ondragstart={start}
	ondragend={ende}
>
	<!-- Link und Knopf getrennt: ein Knopf darf nicht in einem Link stehen -->
	<!-- draggable="false": sonst zieht der Browser den Link statt der Karte -->
	<a class="link" href="/posts/{post.id}" draggable="false">
		<div class="inhalt">
			<span class="plattform">{plattform?.name ?? ''}</span>
			<span class="titel">{post.titel}</span>
			<span class="datum">{kurzDatum(post.datum)}{post.uhrzeit ? `, ${post.uhrzeit}` : ''}</span>
			{#if vergessen}<span class="vergessen">⚠ Noch nicht veröffentlicht?</span>{/if}
			<span class="etikett"><KategorieEtiketten namen={post.kategorien} /></span>
		</div>
		{#if person}
			<Avatar {person} />
		{/if}
	</a>

	{#if naechster}
		<form method="POST" action="/board?/weiter" use:enhance>
			<input type="hidden" name="id" value={post.id} />
			<button class="weiter" type="submit">Weiter zu {naechster.name}</button>
		</form>
	{/if}
</article>

<style>
	.vergessen {
		font-size: 0.75rem;
		font-weight: 600;
		line-height: 1.25;
		color: var(--c-fehler);
	}

	.karte {
		padding: 0.7rem 0.8rem 0.7rem 1rem;
		border-left: 6px solid var(--c-rand);
		border-radius: var(--radius-gross);
		background: var(--c-weiss);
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

	.karte[draggable='true'] {
		cursor: grab;
	}

	/* Während des Ziehens blasser */
	.gezogen {
		opacity: 0.4;
	}

	/* Veröffentlichte Posts blasser, wie im Mockup */
	/* Veröffentlicht: zurückgenommen ohne weissen Hintergrund und Schatten.
	   Keine Transparenz, damit die Schrift lesbar bleibt (Kontrast, Lighthouse) */
	.veroeffentlicht {
		background: transparent;
		box-shadow: inset 0 0 0 1px var(--c-rand);
	}

	.link {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.5rem;
		text-decoration: none;
	}

	.link:hover .titel {
		text-decoration: underline;
	}

	.inhalt {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		min-width: 0;
	}

	.plattform,
	.datum {
		font-size: 0.75rem;
		color: var(--c-text-grau);
	}

	.titel {
		font-weight: 500;
	}

	.etikett {
		margin-top: 0.2rem;
	}

	.weiter {
		margin-top: 0.6rem;
		padding: 0.25rem 0.7rem;
		border: 1px solid var(--c-rand);
		border-radius: var(--radius);
		background: var(--c-weiss);
		font: inherit;
		font-size: 0.8rem;
		cursor: pointer;
	}

	.weiter:hover {
		border-color: var(--c-text);
	}
</style>
