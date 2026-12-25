<script>
	import { enhance } from '$app/forms';
	import AnmeldeRahmen from '#lib/components/AnmeldeRahmen.svelte';
	import Meldung from '#lib/components/Meldung.svelte';

	/** @type {import('./$types').PageProps} */
	let { form } = $props();

	/** @type {import('#lib/server/pruefung.js').KontoFehler} */
	const fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head>
	<title>Anmelden · Planer</title>
</svelte:head>

<AnmeldeRahmen>
	<h1>Anmelden</h1>
	<p class="unter">Schön, dass du wieder da bist!</p>

	{#if fehler.allgemein}
		<!-- Wer noch kein Konto hat, landet oft hier (Evaluation I-7): gleich den Weg anbieten -->
		<Meldung art="fehler">{fehler.allgemein} Noch kein Konto? <a href="/registrieren">Konto erstellen</a></Meldung>
	{/if}

	<form method="POST" use:enhance novalidate>
		<div class="feld">
			<label for="email">E-Mail</label>
			<input
				id="email"
				name="email"
				type="email"
				autocomplete="email"
				value={form?.email ?? ''}
				aria-invalid={fehler.email ? 'true' : undefined}
				aria-describedby={fehler.email ? 'email-fehler' : undefined}
			/>
			{#if fehler.email}<p class="feld-fehler" id="email-fehler">{fehler.email}</p>{/if}
		</div>

		<div class="feld">
			<label for="passwort">Passwort</label>
			<input
				id="passwort"
				name="passwort"
				type="password"
				autocomplete="current-password"
				aria-invalid={fehler.passwort ? 'true' : undefined}
				aria-describedby={fehler.passwort ? 'passwort-fehler' : undefined}
			/>
			{#if fehler.passwort}<p class="feld-fehler" id="passwort-fehler">{fehler.passwort}</p>{/if}
		</div>

		<button class="knopf breit" type="submit">Anmelden</button>
	</form>

	<!-- Als Knopf statt als kleiner Link, damit neue Personen ihn finden (Evaluation I-7) -->
	<p class="oder"><span>Noch kein Konto?</span></p>
	<a class="knopf knopf-hell neu" href="/registrieren">Konto erstellen</a>
</AnmeldeRahmen>

<style>
	h1 {
		font-size: 2.2rem;
		margin-bottom: 0.2rem;
	}

	.unter {
		margin: 0 0 1.8rem;
	}

	.feld {
		margin-bottom: 1.2rem;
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
		margin-top: 0.4rem;
		background: var(--c-dunkel);
		border-color: var(--c-dunkel);
	}

	.oder {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		margin: 1.6rem 0 0.8rem;
		font-size: 0.9rem;
		color: var(--c-text-grau);
	}

	.oder::before,
	.oder::after {
		content: '';
		flex: 1;
		border-top: 1px solid var(--c-rand);
	}

	.neu {
		display: block;
		width: 100%;
		text-align: center;
		text-decoration: none;
	}
</style>
