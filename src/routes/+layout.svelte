<script>
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { onNavigate } from '$app/navigation';
	import IdeeFenster from '#lib/components/IdeeFenster.svelte';
	import { bewegungReduziert } from '#lib/bewegung.js';
	import Sidebar from '#lib/components/Sidebar.svelte';
	import Toast from '#lib/components/Toast.svelte';

	/** @type {import('./$types').LayoutProps} */
	let { data, children } = $props();

	// Seiten, die einen Toast zeigen, geben ihn in ihren Daten mit (Dashboard und Board)
	// Sanfter Übergang beim Wechsel auf eine andere Seite (View Transitions des Browsers).
	// Nur bei einem anderen Pfad: Aktionen auf derselben Seite animieren die Karten selbst.
	onNavigate((navigation) => {
		if (!document.startViewTransition || bewegungReduziert()) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
		return new Promise((fertig) => {
			document.startViewTransition(async () => {
				fertig();
				await navigation.complete;
			});
		});
	});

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
	<IdeeFenster />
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
		grid-template-columns: 232px 1fr;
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
