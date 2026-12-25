<script>
	import { page } from '$app/state';
	import { findeKategorie } from '#lib/config.js';

	/**
	 * Kategorie als kleines Etikett mit farbigem Punkt (auf Ideen- und Post-Karten).
	 * Die Farbe kommt aus den Kategorien des Teams (+layout.server.js).
	 * @type {{ name: string }}
	 */
	let { name } = $props();

	const kategorie = $derived(findeKategorie(name, page.data.kategorien));
</script>

<span class="etikett" title="Kategorie: {name}">
	<span class="punkt" style:background={kategorie.farbe}></span>
	<span class="name">{name}</span>
</span>

<style>
	.etikett {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		max-width: 100%;
		padding: 0.1rem 0.5rem 0.1rem 0.4rem;
		border-radius: 999px;
		background: rgb(255 255 255 / 0.75);
		box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.08);
		font-size: 0.72rem;
		line-height: 1.4;
		color: var(--c-text);
		white-space: nowrap;
		overflow: hidden;
	}

	/* Lange Namen in schmalen Spalten mit «…» kürzen (ganzer Name im Tooltip) */
	.name {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.punkt {
		flex-shrink: 0;
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
	}
</style>
