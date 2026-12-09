<script>
	/**
	 * Eine Spalte im Ideen-Board mit Titel und Anzahl.
	 * Mit `ablegen` nimmt die Spalte gezogene Karten an (Drag & Drop); `hervorheben` zeigt das
	 * beim Ziehen mit einem gestrichelten Rand an.
	 * @type {{
	 *   titel: string,
	 *   anzahl: number,
	 *   hervorheben?: boolean,
	 *   ablegen?: () => void,
	 *   leer?: import('svelte').Snippet,
	 *   children: import('svelte').Snippet
	 * }}
	 * `leer`: Hinweis, wenn die Spalte keine Karten hat.
	 */
	let { titel, anzahl, hervorheben = false, ablegen, leer, children } = $props();

	/** @param {DragEvent} event */
	function ueber(event) {
		// Nur wenn die Spalte Karten annimmt: Standard verhindern, sonst verbietet der Browser das Ablegen
		if (hervorheben) event.preventDefault();
	}

	/** @param {DragEvent} event */
	function los(event) {
		if (!hervorheben) return;
		event.preventDefault();
		ablegen?.();
	}
</script>

<section class="spalte" class:hervorheben aria-label={titel} ondragover={ueber} ondrop={los}>
	<header>
		<h2>{titel}</h2>
		<span class="anzahl">{anzahl}</span>
	</header>

	{#if anzahl === 0}
		<div class="leer">
			{#if leer}{@render leer()}{:else}Noch nichts hier.{/if}
		</div>
	{:else}
		<div class="karten">
			{@render children()}
		</div>
	{/if}
</section>

<style>
	.spalte {
		padding: 1rem;
		border: 2px solid transparent;
		border-radius: var(--radius-gross);
		background: var(--c-spalte);
		min-height: 60vh;
	}

	/* Beim Ziehen: Spalten, in die man ablegen kann */
	.hervorheben {
		border: 2px dashed var(--c-rand);
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 1rem;
	}

	h2 {
		margin: 0;
		font-family: var(--font-body);
		font-size: 1.1rem;
		font-weight: 500;
	}

	.anzahl {
		font-size: 0.85rem;
		color: var(--c-text-grau);
	}

	.karten {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.leer {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.6rem;
		padding: 1rem;
		border: 1.5px dashed var(--c-rand);
		border-radius: var(--radius);
		font-size: 0.9rem;
		color: var(--c-text-grau);
	}
</style>
