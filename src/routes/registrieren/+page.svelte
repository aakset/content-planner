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
	<title>Konto erstellen · Planer</title>
</svelte:head>

<AnmeldeRahmen>
	<h1>Konto erstellen</h1>
	<p class="unter">Danach trittst du deinem Team bei oder erstellst ein neues.</p>

	{#if fehler.allgemein}
		<Meldung art="fehler">{fehler.allgemein}</Meldung>
	{/if}

	<form method="POST" use:enhance novalidate>
		<div class="feld">
			<label for="name">Name</label>
			<input
				id="name"
				name="name"
				autocomplete="name"
				maxlength="60"
				value={form?.name ?? ''}
				aria-invalid={fehler.name ? 'true' : undefined}
				aria-describedby={fehler.name ? 'name-fehler' : undefined}
			/>
			{#if fehler.name}<p class="feld-fehler" id="name-fehler">{fehler.name}</p>{/if}
		</div>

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
				autocomplete="new-password"
				aria-invalid={fehler.passwort ? 'true' : undefined}
				aria-describedby="passwort-hinweis{fehler.passwort ? ' passwort-fehler' : ''}"
			/>
			<p class="hinweis" id="passwort-hinweis">Mindestens 8 Zeichen.</p>
			{#if fehler.passwort}<p class="feld-fehler" id="passwort-fehler">{fehler.passwort}</p>{/if}
		</div>

		<button class="knopf breit" type="submit">Konto erstellen</button>
	</form>

	<p class="wechsel">Schon ein Konto? <a href="/login">Anmelden</a></p>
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

	.hinweis {
		margin: 0.3rem 0 0;
		color: var(--c-text-grau);
		font-size: 0.85rem;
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

	.wechsel {
		margin-top: 1.5rem;
		text-align: center;
	}

	.wechsel a {
		font-family: var(--font-heading);
		text-decoration: none;
	}

	.wechsel a:hover {
		text-decoration: underline;
	}
</style>
