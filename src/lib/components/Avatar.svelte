<script>
	/**
	 * Profilbild oder Initialen einer Person im farbigen Kreis.
	 * @type {{ person: import('#lib/config.js').Person, gross?: boolean }}
	 */
	let { person, gross = false } = $props();
</script>

{#if person.bild}
	<!-- ?v= ändert sich bei jedem neuen Bild, damit der Browser nicht das alte zeigt -->
	<img
		class="avatar"
		class:gross
		src="/profilbild/{person.id}?v={person.bild}"
		alt={person.name}
		title={person.name}
		style:background={person.farbe}
		draggable="false"
	/>
{:else}
	<span class="avatar" class:gross style:background={person.farbe} title={person.name}>
		{person.initialen}
	</span>
{/if}

<style>
	.avatar {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 1.6rem;
		height: 1.6rem;
		border-radius: 50%;
		/* Schwarz statt Weiss: erreicht auf allen 6 Avatar-Farben den Kontrast 4.5 : 1 (Lighthouse) */
		color: var(--c-text);
		font-size: 0.7rem;
		font-weight: 600;
	}

	img.avatar {
		object-fit: cover;
	}

	.gross {
		width: 3.5rem;
		height: 3.5rem;
		font-size: 1.2rem;
	}
</style>
