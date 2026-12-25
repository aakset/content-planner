<script>
	import BoardSpalte from '#lib/components/BoardSpalte.svelte';
	import IdeaCard from '#lib/components/IdeaCard.svelte';
	import PostCard from '#lib/components/PostCard.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import { STATUS_EINGEPLANT } from '#lib/config.js';
	import { flip } from 'svelte/animate';
	import { empfangen, flipDauer, senden } from '#lib/bewegung.js';
	import { ideeFensterOeffnen } from '#lib/ideeFenster.svelte.js';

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
	<title>Alle Posts · Planer</title>
</svelte:head>

<h1>Alle Posts</h1>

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
			{#snippet leer()}
				{#if spalte.id === 'idee'}
					Noch keine Ideen.
					<a class="knopf knopf-gelb klein" href="/ideen/neu" onclick={ideeFensterOeffnen}>+ Idee notieren</a>
				{:else if spalte.id === 'in_arbeit'}
					Plane eine Idee ein, dann erscheint sie hier.
				{:else}
					Zieh eine Karte hierher.
				{/if}
			{/snippet}
			{#each spalte.posts as post (post.id)}
				<!-- Animation: Karte fliegt in die neue Spalte, die anderen rutschen nach -->
				<div
					animate:flip={{ duration: flipDauer() }}
					in:empfangen={{ key: post.id }}
					out:senden={{ key: post.id }}
				>
					{#if post.status === 'idee'}
						<IdeaCard {post} />
					{:else}
						<PostCard {post} ziehen={(p) => (gezogen = p)} />
					{/if}
				</div>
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
	.klein {
		padding: 0.3rem 0.8rem;
		font-size: 0.85rem;
	}

	.board {
		display: grid;
		/* 10.5rem: Bei 1024 px Breite passen alle vier Spalten neben die Seitenleiste (Evaluation S-8) */
		grid-template-columns: repeat(4, minmax(10.5rem, 1fr));
		gap: 0.75rem;
		/* Bei wenig Platz scrollt nur das Board seitlich, nicht die ganze Seite */
		overflow-x: auto;
		padding-bottom: 0.5rem;
	}
</style>
