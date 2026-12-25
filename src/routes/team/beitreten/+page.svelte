<script>
	import { enhance } from '$app/forms';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	// Fehler und Eingabe gehören zu dem Kasten, aus dem das Formular kam
	const beitretenFehler = $derived(form?.art === 'beitreten' ? form.fehler : '');
	const erstellenFehler = $derived(form?.art === 'erstellen' ? form.fehler : '');
</script>

<svelte:head>
	<title>Team wählen · Planer</title>
</svelte:head>

<div class="seite">
	<header>
		<span class="logo">Planer</span>
		<form method="POST" action="/abmelden">
			<button class="abmelden" type="submit">Abmelden</button>
		</form>
	</header>

	<main>
		<h1>Willkommen, {data.vorname}.</h1>
		<p class="unter">Tritt dem Team deines Vereins oder deiner Firma bei, oder erstelle ein neues.</p>

		<div class="kaesten">
			<form class="kasten haupt" method="POST" action="?/beitreten" use:enhance novalidate>
				<h2>Einem Team beitreten</h2>
				<p class="erklaerung">Den Einladungscode bekommst du vom Team-Admin.</p>
				<label for="code">Einladungscode</label>
				<input
					id="code"
					name="code"
					placeholder="z. B. TV-22390"
					autocomplete="off"
					value={form?.art === 'beitreten' ? form.wert : ''}
					aria-invalid={beitretenFehler ? 'true' : undefined}
					aria-describedby={beitretenFehler ? 'code-fehler' : undefined}
				/>
				{#if beitretenFehler}<p class="feld-fehler" id="code-fehler">{beitretenFehler}</p>{/if}
				<button class="knopf breit" type="submit">Beitreten</button>
			</form>

			<form class="kasten" method="POST" action="?/erstellen" use:enhance novalidate>
				<h2>Neues Team erstellen</h2>
				<p class="erklaerung">Du wirst Admin und kannst andere mit einem Code in dein Team einladen.</p>
				<label for="teamname">Teamname</label>
				<input
					id="teamname"
					name="teamname"
					placeholder="z. B. FC Russikon"
					maxlength="60"
					value={form?.art === 'erstellen' ? form.wert : ''}
					aria-invalid={erstellenFehler ? 'true' : undefined}
					aria-describedby={erstellenFehler ? 'teamname-fehler' : undefined}
				/>
				{#if erstellenFehler}<p class="feld-fehler" id="teamname-fehler">{erstellenFehler}</p>{/if}
				<button class="knopf breit" type="submit">Erstellen</button>
			</form>
		</div>
	</main>
</div>

<style>
	.seite {
		min-height: 100vh;
		padding: 2.5rem 3rem;
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.logo {
		font-family: var(--font-heading);
		font-weight: 400;
		font-size: 1.3rem;
	}

	header form {
		margin: 0;
	}

	.abmelden {
		padding: 0;
		border: none;
		background: none;
		font: inherit;
		text-decoration: underline;
		cursor: pointer;
	}

	main {
		max-width: 56rem;
		margin: 14vh auto 0;
	}

	h1 {
		font-size: 2.2rem;
		margin-bottom: 0.2rem;
	}

	.unter {
		margin: 0 0 1.8rem;
		font-size: 1.15rem;
	}

	.kaesten {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}

	.kasten {
		display: flex;
		flex-direction: column;
		padding: 1.8rem 2rem;
		border: 1px solid var(--c-text);
		border-radius: var(--radius-gross);
	}

	/* Beitreten ist der häufigere Weg und deshalb hervorgehoben (wie im Mockup) */
	.haupt {
		border-width: 3px;
	}

	h2 {
		margin: 0 0 0.4rem;
		font-family: var(--font-body);
		font-size: 1.2rem;
		font-weight: 500;
	}

	.erklaerung {
		margin: 0 0 1.4rem;
		font-size: 0.9rem;
	}

	.feld-fehler {
		margin: 0.3rem 0 0;
		color: var(--c-fehler);
		font-size: 0.9rem;
	}

	[aria-invalid='true'] {
		border-color: var(--c-fehler);
		border-width: 2px;
	}

	.breit {
		width: 100%;
		margin-top: 1rem;
	}

	@media (max-width: 800px) {
		.seite {
			padding: 1.2rem 1rem;
		}

		main {
			margin-top: 2rem;
		}

		.kaesten {
			grid-template-columns: 1fr;
		}

		.kasten {
			padding: 1.2rem;
		}
	}
</style>
