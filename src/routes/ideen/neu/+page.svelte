<script>
	import { enhance } from '$app/forms';
	import Meldung from '#lib/components/Meldung.svelte';
	import IdeeFelder from '#lib/components/IdeeFelder.svelte';

	// Diese Seite ist der Weg ohne JavaScript; mit JavaScript öffnet «+ Idee notieren» ein Fenster.

	/** @type {import('./$types').PageProps} */
	let { form } = $props();
</script>

<svelte:head>
	<title>Idee notieren · Planer</title>
</svelte:head>

<h1>Idee notieren</h1>

{#if form?.fehler?.allgemein}
	<Meldung art="fehler">{form.fehler.allgemein}</Meldung>
{/if}

<!-- novalidate: die Prüfung macht der Server, damit überall dieselben Meldungen erscheinen -->
<form method="POST" use:enhance novalidate>
	<input type="hidden" name="zurueck" value="/board" />
	<IdeeFelder werte={form?.werte} fehler={form?.fehler} neueKategorie={form?.neueKategorie ?? ''} id="seite" />

	<div class="aktionen">
		<button class="knopf" type="submit">Idee speichern</button>
		<a href="/board">Abbrechen</a>
	</div>
</form>

<style>
	form {
		max-width: 34rem;
		background: var(--c-gelb);
		padding: 1.5rem;
		border-radius: var(--radius-gross);
	}

	.aktionen {
		display: flex;
		align-items: center;
		gap: 1.2rem;
	}
</style>
