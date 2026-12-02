<script>
	import BoardSpalte from '#lib/components/BoardSpalte.svelte';
	import IdeaCard from '#lib/components/IdeaCard.svelte';
	import PostCard from '#lib/components/PostCard.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import { STATUS_EINGEPLANT } from '#lib/config.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	// Drag & Drop: welcher Post gerade gezogen wird (null = keiner)
	/** @type {import('#lib/server/posts.js').Post | null} */
	let gezogen = $state(null);

	// Verstecktes Formular, das nach dem Loslassen den neuen Status an die Action «status» schickt
	/** @type {HTMLFormElement} */
	let statusFormular;
	let ziel = $state({ id: '', status: '' });

	/**
	 * Nimmt die Spalte die gezogene Karte an? Nur eingeplante Spalten und nicht die eigene.
	 * @param {string} spalte
	 */
	function nimmtAn(spalte) {
		return gezogen !== null && spalte !== gezogen.status && STATUS_EINGEPLANT.some((s) => s.id === spalte);
	}

	/** @param {string} spalte */
	async function ablegen(spalte) {
		if (!gezogen) return;
		ziel = { id: gezogen.id, status: spalte };
		gezogen = null;
		await tick(); // erst die versteckten Felder aktualisieren, dann abschicken
		statusFormular.requestSubmit();
	}
</script>

<svelte:head>
	<title>Ideen-Board · Planer</title>
</svelte:head>

<h1>Ideen-Board</h1>

<!-- Erfolgsmeldungen erscheinen als Toast unten (siehe +layout.svelte) -->
{#if form?.fehler}
	<Meldung art="fehler">{form.fehler}</Meldung>
{/if}

<div class="board">
	{#each data.spalten as spalte (spalte.id)}
		<BoardSpalte
			titel={spalte.titel}
			anzahl={spalte.posts.length}
			hervorheben={nimmtAn(spalte.id)}
			ablegen={() => ablegen(spalte.id)}
		>
			{#each spalte.posts as post (post.id)}
				{#if post.status === 'idee'}
					<IdeaCard {post} />
				{:else}
					<PostCard {post} ziehen={(p) => (gezogen = p)} />
				{/if}
			{/each}
		</BoardSpalte>
	{/each}
</div>

<!-- Ziehen ist eine Abkürzung: Mit Tastatur und auf dem Handy gibt es «Weiter zu …» auf den Karten -->
<form method="POST" action="?/status" use:enhance bind:this={statusFormular} hidden>
	<input type="hidden" name="id" value={ziel.id} />
	<input type="hidden" name="status" value={ziel.status} />
</form>

<style>
	.board {
		display: grid;
		grid-template-columns: repeat(4, minmax(14rem, 1fr));
		gap: 1rem;
		/* Bei wenig Platz scrollt nur das Board seitlich, nicht die ganze Seite */
		overflow-x: auto;
		padding-bottom: 0.5rem;
	}
</style>
