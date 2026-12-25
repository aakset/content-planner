<script>
	import KategorieEtikett from '#lib/components/KategorieEtikett.svelte';

	/**
	 * Alle Kategorien eines Posts als Etiketten (1 bis 3).
	 * `kompakt`: nur das erste Etikett und «+2» (für schmale Spalten im Wochenraster);
	 * alle Namen stehen dann im Tooltip.
	 * @type {{ namen: string[], kompakt?: boolean }}
	 */
	let { namen, kompakt = false } = $props();

	const sichtbar = $derived(kompakt ? namen.slice(0, 1) : namen);
	const weitere = $derived(namen.length - sichtbar.length);
</script>

<span class="etiketten" title={kompakt && weitere > 0 ? `Kategorien: ${namen.join(', ')}` : undefined}>
	{#each sichtbar as name (name)}
		<KategorieEtikett {name} />
	{/each}
	{#if weitere > 0}
		<span class="mehr" aria-label="und {weitere} weitere">+{weitere}</span>
	{/if}
</span>

<style>
	.etiketten {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem;
		min-width: 0;
		max-width: 100%;
	}

	.mehr {
		font-size: 0.72rem;
		color: var(--c-text-grau);
	}
</style>
