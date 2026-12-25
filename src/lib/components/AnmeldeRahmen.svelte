<script>
	/**
	 * Rahmen für Anmelden und Registrieren (Mockup S. 1): links dunkel mit Slogan,
	 * rechts das Formular.
	 * @type {{ children: import('svelte').Snippet }}
	 */
	let { children } = $props();
</script>

<div class="rahmen">
	<section class="slogan">
		<span class="logo">Planer</span>
		<div class="text">
			<p class="gross">Vom Einfall im Training zum Post am Freitag</p>
			<p>Ideen im Team sammeln und daraus einen Wochenplan erstellen. Ohne Chats, ohne Tabellen.</p>
		</div>
		<!-- Nur Dekoration (wie im Mockup), deshalb für Screenreader ausgeblendet -->
		<div class="zettel" aria-hidden="true">
			<div class="karte eins"><small>Instagram</small><strong>Event-Ankündigung</strong><small>Fr, 27. Nov, 18:00</small></div>
			<div class="karte zwei"><small>TikTok</small><strong>Event-Ankündigung</strong><small>Fr, 20. Nov, 14:30</small></div>
		</div>
	</section>

	<main class="formular">
		<div class="inhalt">
			{@render children()}
		</div>
	</main>
</div>

<style>
	.rahmen {
		display: grid;
		grid-template-columns: minmax(0, 43fr) minmax(0, 57fr);
		min-height: 100vh;
	}

	.slogan {
		display: flex;
		flex-direction: column;
		padding: 3rem 3.5rem;
		background: var(--c-dunkel);
		color: var(--c-weiss);
	}

	.logo {
		font-family: var(--font-heading);
		font-weight: 400;
		font-size: 1.3rem;
	}

	.text {
		margin-top: auto;
		max-width: 28rem;
	}

	.gross {
		margin: 0 0 1.2rem;
		font-family: var(--font-heading);
		font-size: 2.2rem;
		font-weight: 400;
		line-height: 1.2;
	}

	.zettel {
		position: relative;
		height: 13rem;
		margin-top: 2rem;
	}

	.karte {
		position: absolute;
		display: flex;
		flex-direction: column;
		width: 16rem;
		padding: 0.6rem 0.9rem;
		border-radius: var(--radius);
		background: var(--c-gelb);
		color: var(--c-text);
	}

	.karte small {
		color: var(--c-text-grau);
	}

	.eins {
		top: 0;
		left: 0;
		transform: rotate(-4deg);
	}

	.zwei {
		top: 6.5rem;
		left: 12rem;
		transform: rotate(5deg);
	}

	.formular {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 2rem 1.5rem;
	}

	.inhalt {
		width: 100%;
		max-width: 25rem;
	}

	/* Schmale Bildschirme: Slogan als kurzer Kopf oben */
	@media (max-width: 800px) {
		.rahmen {
			grid-template-columns: 1fr;
			grid-template-rows: auto 1fr;
		}

		.slogan {
			padding: 1.2rem 1rem;
		}

		.text {
			margin-top: 1rem;
		}

		.gross {
			font-size: 1.4rem;
			margin-bottom: 0.4rem;
		}

		.zettel {
			display: none;
		}

		.formular {
			align-items: flex-start;
		}
	}
</style>
