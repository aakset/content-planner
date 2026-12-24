<script>
	import { ideeFensterOeffnen } from '#lib/ideeFenster.svelte.js';

	/**
	 * Karte «Erste Schritte» im Dashboard eines neuen Teams. Erledigte Schritte sind abgehakt;
	 * sind alle drei erledigt, zeigt das Dashboard die Karte nicht mehr.
	 * @type {{
	 *   idee: boolean,
	 *   eingeplant: boolean,
	 *   team: boolean,
	 *   einplanenLink: string | null,
	 *   istAdmin: boolean
	 * }}
	 */
	let { idee, eingeplant, team, einplanenLink, istAdmin } = $props();

	const erledigt = $derived([idee, eingeplant, team].filter(Boolean).length);
</script>

<section class="erste" aria-labelledby="erste-titel">
	<div class="kopf">
		<h2 id="erste-titel">Erste Schritte</h2>
		<span class="stand">{erledigt} von 3 erledigt</span>
	</div>

	<ol>
		<li class:erledigt={idee}>
			<span class="marke" aria-hidden="true">{idee ? '✓' : '1'}</span>
			<span>
				{#if idee}
					Notiere deine erste Idee
				{:else}
					<a href="/ideen/neu" onclick={ideeFensterOeffnen}>Notiere deine erste Idee</a>
				{/if}
				<small>Titel und Kategorie genügen.</small>
			</span>
			{#if idee}<span class="unsichtbar">(erledigt)</span>{/if}
		</li>
		<li class:erledigt={eingeplant}>
			<span class="marke" aria-hidden="true">{eingeplant ? '✓' : '2'}</span>
			<span>
				{#if !eingeplant && einplanenLink}
					<a href={einplanenLink}>Plane eine Idee ein</a>
				{:else}
					Plane eine Idee ein
				{/if}
				<small>Datum, Uhrzeit, Person und Plattform wählen.</small>
			</span>
			{#if eingeplant}<span class="unsichtbar">(erledigt)</span>{/if}
		</li>
		<li class:erledigt={team}>
			<span class="marke" aria-hidden="true">{team ? '✓' : '3'}</span>
			<span>
				{#if team}
					Lade dein Team ein
				{:else}
					<a href="/team">Lade dein Team ein</a>
				{/if}
				<small>{istAdmin ? 'Den Einladungscode findest du unter «Team & Einstellungen».' : 'Den Einladungscode hat dein Team-Admin.'}</small>
			</span>
			{#if team}<span class="unsichtbar">(erledigt)</span>{/if}
		</li>
	</ol>
</section>

<style>
	.erste {
		margin-bottom: 1.5rem;
		padding: 1.1rem 1.3rem;
		border: 1px solid var(--c-dunkel);
		border-radius: var(--radius-gross);
		background: var(--c-weiss);
		animation: herein var(--dauer-lang) var(--kurve);
	}

	@keyframes herein {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}

	.kopf {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		margin-bottom: 0.6rem;
	}

	h2 {
		margin: 0;
		font-size: 1.15rem;
	}

	.stand {
		font-size: 0.85rem;
		color: var(--c-text-grau);
	}

	ol {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.8rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		align-items: flex-start;
		gap: 0.6rem;
	}

	li > span:nth-child(2) {
		display: flex;
		flex-direction: column;
	}

	.marke {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 1.6rem;
		height: 1.6rem;
		border: 1.5px solid var(--c-dunkel);
		border-radius: 50%;
		font-size: 0.85rem;
		transition: background var(--dauer), color var(--dauer);
	}

	.erledigt .marke {
		border-color: var(--c-geplant);
		background: var(--c-geplant);
		color: var(--c-weiss);
	}

	.erledigt {
		color: var(--c-text-grau);
	}

	a {
		font-family: var(--font-heading);
		text-decoration: none;
	}

	a:hover {
		text-decoration: underline;
	}

	small {
		font-size: 0.8rem;
		color: var(--c-text-grau);
	}

	.unsichtbar {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}

	@media (max-width: 1000px) {
		ol {
			grid-template-columns: 1fr;
		}
	}
</style>
