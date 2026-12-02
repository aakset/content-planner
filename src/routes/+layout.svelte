<script>
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import Sidebar from '#lib/components/Sidebar.svelte';
	import Toast from '#lib/components/Toast.svelte';

	/** @type {import('./$types').LayoutProps} */
	let { data, children } = $props();

	// Seiten, die einen Toast zeigen, geben ihn in ihren Daten mit (Dashboard und Board)
	const toast = $derived(/** @type {import('#lib/toast.js').Toast | null | undefined} */ (page.data.toast));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Planer</title>
</svelte:head>

{#if data.team}
	<!-- Angemeldet und im Team: Seitenleiste + Inhalt -->
	<div class="app">
		<Sidebar />
		<main>
			{@render children()}
		</main>
	</div>
{:else}
	<!-- Login, Registrieren und Team wählen bringen ihr eigenes Layout mit (Mockup S. 1–2) -->
	{@render children()}
{/if}

{#if toast}
	<!-- key: bei einer neuen Meldung wird der Toast neu aufgebaut (Screenreader lesen ihn vor) -->
	{#key toast.text}
		<Toast {toast} />
	{/key}
{/if}

<style>
	.app {
		display: grid;
		grid-template-columns: 260px 1fr;
		min-height: 100vh;
	}

	main {
		padding: 2.5rem 2rem;
		min-width: 0;
	}

	@media (max-width: 800px) {
		.app {
			grid-template-columns: 1fr;
			grid-template-rows: auto 1fr;
		}

		main {
			padding: 1.5rem 1rem;
		}
	}
</style>
