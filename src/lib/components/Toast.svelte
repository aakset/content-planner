<script>
	import { enhance } from '$app/forms';
	import { page } from '$app/state';

	/**
	 * Bestätigung unten auf der Seite (wie im Mockup S. 5), optional mit «Rückgängig».
	 * Bleibt stehen, bis man sie schliesst oder weiterklickt.
	 * @type {{ toast: import('#lib/toast.js').Toast }}
	 */
	let { toast } = $props();

	// Dieselbe Seite ohne Meldung: zum Schliessen und als Ziel nach «Rückgängig»
	const ohneMeldung = $derived.by(() => {
		const url = new URL(page.url.href);
		url.searchParams.delete('meldung');
		url.searchParams.delete('id');
		url.searchParams.delete('vorher');
		return url.pathname + url.search;
	});
</script>

<!-- role="status" liest die Bestätigung höflich vor, role="alert" einen Fehler sofort -->
<div class="toast {toast.art}" role={toast.art === 'fehler' ? 'alert' : 'status'}>
	<span class="text">{toast.text}</span>

	{#if toast.rueckgaengig}
		<form method="POST" action="/?/rueckgaengig" use:enhance>
			<input type="hidden" name="id" value={toast.rueckgaengig.id} />
			<input type="hidden" name="art" value={toast.rueckgaengig.art} />
			<input type="hidden" name="status" value={toast.rueckgaengig.status} />
			<input type="hidden" name="vorher" value={toast.rueckgaengig.vorher ?? ''} />
			<input type="hidden" name="zurueck" value={ohneMeldung} />
			<button class="rueckgaengig" type="submit">Rückgängig</button>
		</form>
	{/if}

	<!-- Ein Link statt Knopf: funktioniert auch ohne JavaScript -->
	<a class="schliessen" href={ohneMeldung} aria-label="Meldung schliessen" data-sveltekit-noscroll>×</a>
</div>

<style>
	.toast {
		position: fixed;
		bottom: 1.5rem;
		left: 50%;
		transform: translateX(-50%);
		z-index: 10;
		display: flex;
		align-items: center;
		gap: 1.2rem;
		width: max-content;
		max-width: calc(100vw - 2rem);
		padding: 0.8rem 1rem 0.8rem 1.2rem;
		border-radius: var(--radius);
		background: var(--c-dunkel);
		color: var(--c-weiss);
		box-shadow: 0 4px 16px rgb(0 0 0 / 0.25);
		animation: herein var(--dauer-lang) var(--kurve);
	}

	/* Gleitet von unten herein (bei «Bewegung reduzieren» ohne Animation, siehe app.css) */
	@keyframes herein {
		from {
			opacity: 0;
			transform: translate(-50%, 16px);
		}
	}

	.erfolg .text::before {
		content: '✓ ';
	}

	.fehler {
		background: var(--c-fehler);
	}

	form {
		margin: 0;
	}

	.rueckgaengig {
		padding: 0;
		border: none;
		background: none;
		color: var(--c-gelb);
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}

	.rueckgaengig:hover {
		text-decoration: underline;
	}

	.schliessen {
		color: var(--c-weiss);
		font-size: 1.3rem;
		line-height: 1;
		text-decoration: none;
	}

	.rueckgaengig:focus-visible,
	.schliessen:focus-visible {
		outline: 2px solid var(--c-gelb);
		outline-offset: 2px;
	}
</style>
