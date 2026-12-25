<script>
	/**
	 * Eine Tag-Spalte im Wochenraster: Wochentag, Tag im Monat und darunter die Posts.
	 * Der heutige Tag ist hellblau hinterlegt.
	 * `platzhalter`: gestrichelter Kasten «Post landet hier» beim Einplanen (Mockup S. 4).
	 * `waehlen`: nur beim Einplanen mit JavaScript; Knopf «Hier einplanen» setzt das Datum im Panel (Evaluation S-1, S-6).
	 * @type {{ wochentag: string, tag: number, heute: boolean, platzhalter?: boolean, waehlen?: () => void, children?: import('svelte').Snippet }}
	 */
	let { wochentag, tag, heute, platzhalter = false, waehlen, children } = $props();
</script>

<section class="tag" class:heute aria-current={heute ? 'date' : undefined}>
	<h3>
		<span class="wochentag">{wochentag}</span>
		<span class="zahl">{tag}</span>
	</h3>
	<div class="posts">
		{@render children?.()}
		{#if platzhalter}
			<div class="platzhalter">Post landet hier</div>
		{:else if waehlen}
			<button class="waehlen" type="button" onclick={waehlen} aria-label="Hier einplanen: {wochentag} {tag}.">Hier einplanen</button>
		{/if}
	</div>
</section>

<style>
	.tag {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		min-width: 0;
		min-height: 28rem;
		padding: 0.75rem 0.5rem;
		border-radius: var(--radius-gross);
		background: var(--c-spalte);
	}

	.heute {
		background: var(--c-heute);
	}

	h3 {
		display: flex;
		flex-direction: column;
		margin: 0;
		padding: 0 0.25rem;
		font-family: var(--font-body);
		font-weight: 400;
	}

	.wochentag {
		font-size: 0.9rem;
		color: var(--c-text-grau);
	}

	.zahl {
		font-size: 1.3rem;
	}

	.posts {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.platzhalter,
	.waehlen {
		padding: 1.2rem 0.5rem;
		border: 1.5px dashed var(--c-rand);
		border-radius: var(--radius);
		color: var(--c-text-grau);
		font-size: 0.8rem;
		text-align: center;
	}

	.waehlen {
		padding: 0.6rem 0.3rem;
		background: transparent;
		font: inherit;
		font-size: 0.8rem;
		cursor: pointer;
		transition:
			border-color var(--dauer) var(--kurve),
			color var(--dauer) var(--kurve);
	}

	.waehlen:hover,
	.waehlen:focus-visible {
		border-color: var(--c-dunkel);
		color: var(--c-dunkel);
	}

	/* Schmale Bildschirme (mit Seitenleiste wird es unter 1000px zu eng): Tage untereinander */
	@media (max-width: 1000px) {
		.tag {
			flex-direction: row;
			align-items: flex-start;
			min-height: 0;
		}

		h3 {
			flex: 0 0 2.5rem;
		}

		.posts {
			flex: 1;
		}
	}
</style>
