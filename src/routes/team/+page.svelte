<script>
	import { enhance } from '$app/forms';
	import Avatar from '#lib/components/Avatar.svelte';
	import { AVATAR_FARBEN, AVATAR_FARB_NAMEN, BILD_PIXEL, KATEGORIE_MAX, ROLLE_MAX, initialen } from '#lib/config.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	/** @type {import('#lib/config.js').Kategorie[]} */
	const kategorien = $derived(data.kategorien ?? []);

	// «Code kopieren» nur, wenn der Browser die Zwischenablage anbietet (ohne JavaScript: Code abschreiben)
	let kopierbar = $state(false);
	/** @type {'' | 'ok' | 'fehler'} */
	let kopiert = $state('');
	$effect(() => {
		kopierbar = Boolean(navigator.clipboard);
	});

	// Profil: nach einem Fehler die Eingaben behalten, sonst die gespeicherten Werte
	const profil = $derived(form?.profil ?? data.profil);
	/** @type {Partial<Record<string, string>>} */
	const profilFehler = $derived(form?.profilFehler ?? {});
	let farbe = $derived(profil.farbe);
	let name = $derived(profil.name);
	let bildGewaehlt = $state(false);
	/** Name der gewählten Datei (wie auf dem Gerät, vor dem Verkleinern) */
	let dateiname = $state('');
	/** Vorschau des gewählten Bilds (Adresse im Browser), bis es hochgeladen ist */
	let vorschau = $state('');

	/** So sieht der eigene Avatar mit den aktuellen Eingaben aus */
	const ich = $derived({
		id: data.konto?.id ?? '',
		name,
		initialen: initialen(name),
		farbe,
		bild: data.konto?.bild ?? ''
	});

	/**
	 * Verkleinert das gewählte Bild im Browser auf ein Quadrat mit 256 Pixeln (Mitte des Bilds)
	 * und ersetzt die Datei im Feld durch das kleine JPG. Ohne JavaScript wird die Datei so
	 * hochgeladen, wie sie ist; der Server lehnt sie ab, wenn sie zu gross ist.
	 * @param {Event & { currentTarget: HTMLInputElement }} event
	 */
	async function bildVerkleinern(event) {
		const feld = event.currentTarget;
		const datei = feld.files?.[0];
		bildGewaehlt = Boolean(datei);
		dateiname = datei?.name ?? '';
		if (!datei) return;
		try {
			const bitmap = await createImageBitmap(datei);
			const seite = Math.min(bitmap.width, bitmap.height);
			const leinwand = document.createElement('canvas');
			leinwand.width = BILD_PIXEL;
			leinwand.height = BILD_PIXEL;
			leinwand.getContext('2d')?.drawImage(
				bitmap,
				(bitmap.width - seite) / 2,
				(bitmap.height - seite) / 2,
				seite,
				seite,
				0,
				0,
				BILD_PIXEL,
				BILD_PIXEL
			);
			/** @type {Blob | null} */
			const klein = await new Promise((fertig) => leinwand.toBlob(fertig, 'image/jpeg', 0.85));
			if (!klein) return;
			const liste = new DataTransfer();
			liste.items.add(new File([klein], 'profilbild.jpg', { type: 'image/jpeg' }));
			feld.files = liste.files;
			if (vorschau) URL.revokeObjectURL(vorschau);
			vorschau = URL.createObjectURL(klein);
		} catch {
			// Kein lesbares Bild: der Server meldet das beim Hochladen
			vorschau = '';
		}
	}

	async function codeKopieren() {
		if (!data.code) return;
		try {
			await navigator.clipboard.writeText(data.code);
			kopiert = 'ok';
		} catch {
			// z. B. wenn der Browser den Zugriff auf die Zwischenablage verweigert
			kopiert = 'fehler';
		}
		setTimeout(() => (kopiert = ''), 4000);
	}
</script>

<svelte:head>
	<title>Team & Einstellungen · Planer</title>
</svelte:head>

<h1>{data.team?.name}</h1>

<section class="code" aria-labelledby="code-titel">
	<h2 id="code-titel">Einladungscode</h2>
	{#if data.code}
		<div class="code-zeile">
			<p class="wert">{data.code}</p>
			{#if kopierbar}
				<button class="knopf knopf-hell kopieren" type="button" onclick={codeKopieren}>Code kopieren</button>
			{/if}
			<span class="bestaetigung" class:fehler={kopiert === 'fehler'} role="status">
				{kopiert === 'ok' ? 'Code kopiert.' : kopiert === 'fehler' ? 'Kopieren ging nicht, schreib den Code ab.' : ''}
			</span>
		</div>
		<p>Gib diesen Code neuen Mitgliedern. Sie geben ihn nach der Registrierung unter «Einem Team beitreten» ein.</p>
	{:else}
		<p>Den Code für neue Mitglieder hat dein Team-Admin {data.adminName}.</p>
	{/if}
</section>

<section aria-labelledby="mitglieder-titel">
	<h2 id="mitglieder-titel">Mitglieder ({data.liste.length})</h2>
	<ul class="liste">
		{#each data.liste as person (person.id)}
			<li>
				<Avatar {person} />
				<span class="name">
					{person.name}{person.istIch ? ' (du)' : ''}
					{#if person.rolle}<span class="aufgabe">{person.rolle}</span>{/if}
				</span>
				{#if person.istIch}<a class="bearbeiten" href="#profil">Profil bearbeiten</a>{/if}
				<span class="rolle" class:admin={person.istAdmin}>{person.istAdmin ? 'Admin' : 'Mitglied'}</span>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="kategorien-titel">
	<h2 id="kategorien-titel">Kategorien ({kategorien.length})</h2>
	<p class="erklaerung">
		Die Standard-Kategorien hat jedes Team. Eigene Kategorien könnt ihr hier oder beim Notieren hinzufügen{data.team?.istAdmin ? '; als Admin kannst du sie wieder entfernen' : ''}.
	</p>
	<ul class="kategorien">
		{#each kategorien as kategorie (kategorie.name)}
			<li class:eigen={kategorie.eigen}>
				<i class="punkt" style:background={kategorie.farbe}></i>
				{kategorie.name}
				{#if kategorie.eigen && data.team?.istAdmin}
					<form method="POST" action="?/kategorieEntfernen" use:enhance>
						<input type="hidden" name="name" value={kategorie.name} />
						<button class="entfernen" type="submit" aria-label="Kategorie {kategorie.name} entfernen">×</button>
					</form>
				{/if}
			</li>
		{/each}
	</ul>
	<form class="neu" method="POST" action="?/kategorieHinzufuegen" use:enhance novalidate>
		<label for="kategorie-name">Neue Kategorie</label>
		<div class="zeile">
			<input
				id="kategorie-name"
				name="name"
				maxlength={KATEGORIE_MAX}
				placeholder="z. B. Vereinsreise"
				value={form?.name ?? ''}
				aria-invalid={form?.kategorieFehler ? 'true' : undefined}
				aria-describedby={form?.kategorieFehler ? 'kategorie-fehler' : undefined}
			/>
			<button class="knopf knopf-hell" type="submit">Hinzufügen</button>
		</div>
		{#if form?.kategorieFehler}<p class="feld-fehler" id="kategorie-fehler">{form.kategorieFehler}</p>{/if}
	</form>
</section>

<section id="profil" aria-labelledby="profil-titel">
	<h2 id="profil-titel">Dein Profil</h2>
	<p class="erklaerung">So sieht dein Team dich auf Karten, im Wochenplan und in der Liste oben.</p>

	<form
		class="profil"
		method="POST"
		action="?/profil"
		use:enhance={() =>
			async ({ update }) => {
				await update({ reset: false });
			}}
		novalidate
	>
		<label for="profil-name">Name</label>
		<input
			id="profil-name"
			name="name"
			maxlength="60"
			autocomplete="name"
			bind:value={name}
			aria-invalid={profilFehler.name ? 'true' : undefined}
			aria-describedby={profilFehler.name ? 'profil-name-fehler' : undefined}
		/>
		{#if profilFehler.name}<p class="feld-fehler" id="profil-name-fehler">{profilFehler.name}</p>{/if}

		<label for="profil-rolle">Rolle im Team <span class="optional">(optional)</span></label>
		<input
			id="profil-rolle"
			name="rolle"
			maxlength={ROLLE_MAX}
			placeholder="z. B. Fotos und Reels"
			value={profil.rolle}
			aria-invalid={profilFehler.rolle ? 'true' : undefined}
			aria-describedby={profilFehler.rolle ? 'profil-rolle-fehler' : undefined}
		/>
		{#if profilFehler.rolle}<p class="feld-fehler" id="profil-rolle-fehler">{profilFehler.rolle}</p>{/if}

		<fieldset class="farben">
			<legend>Farbe deines Avatars</legend>
			{#each AVATAR_FARBEN as wert, i (wert)}
				<label class="farbe" style:--farbe={wert}>
					<input type="radio" name="farbe" value={wert} bind:group={farbe} />
					<span class="kreis" aria-hidden="true"></span>
					<span class="unsichtbar">{AVATAR_FARB_NAMEN[i]}</span>
				</label>
			{/each}
			<span class="vorschau"><Avatar person={ich} gross /></span>
		</fieldset>
		{#if profilFehler.farbe}<p class="feld-fehler">{profilFehler.farbe}</p>{/if}
		{#if profilFehler.allgemein}<p class="feld-fehler">{profilFehler.allgemein}</p>{/if}

		<button class="knopf" type="submit">Profil speichern</button>
	</form>

	<form
		class="bild"
		method="POST"
		action="?/bild"
		enctype="multipart/form-data"
		use:enhance={() =>
			async ({ result, update }) => {
				await update();
				if (result.type === 'redirect') {
					bildGewaehlt = false;
					dateiname = '';
					vorschau = '';
				}
			}}
	>
		<h3>Profilbild</h3>
		<div class="bild-zeile">
			{#if vorschau}
				<img class="neu-vorschau" src={vorschau} alt="Vorschau deines neuen Profilbilds" />
			{:else}
				<Avatar person={ich} gross />
			{/if}
			<div>
				<!-- Eigener Knopf statt des Standard-Felds, dessen Text je nach Browser und Sprache anders ist -->
				<div class="datei-zeile">
					<input
						id="profil-bild"
						class="datei"
						name="bild"
						type="file"
						accept="image/jpeg,image/png,image/webp"
						onchange={bildVerkleinern}
						aria-invalid={form?.bildFehler ? 'true' : undefined}
						aria-describedby="bild-hinweis{form?.bildFehler ? ' bild-fehler' : ''}"
					/>
					<label class="knopf knopf-hell datei-knopf" for="profil-bild">Bild auswählen</label>
					<span class="dateiname">{dateiname || 'Kein Bild ausgewählt'}</span>
				</div>
				<p class="hinweis" id="bild-hinweis">JPG, PNG oder WebP. Das Bild wird quadratisch zugeschnitten.</p>
				{#if form?.bildFehler}<p class="feld-fehler" id="bild-fehler">{form.bildFehler}</p>{/if}
				<button class="knopf knopf-hell" type="submit" disabled={!bildGewaehlt}>Bild hochladen</button>
			</div>
		</div>
	</form>
	{#if data.konto?.bild}
		<form class="entfernen-bild" method="POST" action="?/bildEntfernen" use:enhance>
			<button class="text-knopf" type="submit">Profilbild entfernen</button>
		</form>
	{/if}
</section>

<!-- Auf schmalen Bildschirmen ist die Person in der Seitenleiste ausgeblendet: Abmelden auch hier -->
<form class="abmelden" method="POST" action="/abmelden">
	<button class="knopf knopf-hell" type="submit">Abmelden</button>
</form>

<style>
	section {
		max-width: 36rem;
		margin-bottom: 2rem;
	}

	h2 {
		font-size: 1.1rem;
	}

	.code {
		padding: 1.2rem 1.4rem;
		border-radius: var(--radius-gross);
		background: var(--c-gelb);
	}

	.code p {
		margin: 0;
	}

	.wert {
		margin-bottom: 0.4rem !important;
		font-family: var(--font-heading);
		font-size: 1.8rem;
		font-weight: 400;
		letter-spacing: 0.05em;
	}

	.code-zeile {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.8rem;
		margin-bottom: 0.4rem;
	}

	.code-zeile .wert {
		margin-bottom: 0 !important;
	}

	.kopieren {
		padding: 0.35rem 0.9rem;
		font-size: 0.9rem;
	}

	.bestaetigung {
		font-size: 0.9rem;
		color: var(--c-geplant);
	}

	.bestaetigung.fehler {
		color: var(--c-fehler);
	}

	.liste {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.liste li {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.7rem 0;
		border-bottom: 1px solid var(--c-spalte);
	}

	.name {
		flex: 1;
	}

	.rolle {
		padding: 0.15rem 0.6rem;
		border: 1px solid var(--c-rand);
		border-radius: 999px;
		font-size: 0.8rem;
		color: var(--c-text-grau);
	}

	.admin {
		border-color: var(--c-dunkel);
		background: var(--c-dunkel);
		color: var(--c-weiss);
	}

	.erklaerung {
		margin: 0 0 0.8rem;
		font-size: 0.9rem;
		color: var(--c-text-grau);
	}

	.kategorien {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0 0 1rem;
		padding: 0;
		list-style: none;
	}

	.kategorien li {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.25rem 0.65rem 0.25rem 0.55rem;
		border: 1px solid var(--c-rand);
		border-radius: 999px;
		font-size: 0.85rem;
	}

	.kategorien li.eigen {
		border-style: dashed;
	}

	.punkt {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
	}

	.kategorien form {
		display: inline;
		margin: 0;
	}

	.entfernen {
		padding: 0 0.1rem;
		border: none;
		background: none;
		font: inherit;
		font-size: 1rem;
		line-height: 1;
		color: var(--c-text-grau);
		cursor: pointer;
	}

	.entfernen:hover {
		color: var(--c-fehler);
	}

	.zeile {
		display: flex;
		gap: 0.5rem;
	}

	.zeile input {
		max-width: 18rem;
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

	.aufgabe {
		display: block;
		font-size: 0.85rem;
		color: var(--c-text-grau);
	}

	.bearbeiten {
		font-size: 0.85rem;
		color: var(--c-text-grau);
	}

	.profil {
		display: grid;
		gap: 0.35rem;
	}

	.profil label {
		margin-top: 0.5rem;
		font-weight: 600;
	}

	.profil .knopf {
		justify-self: start;
		margin-top: 0.8rem;
	}

	.optional {
		font-weight: 400;
		color: var(--c-text-grau);
	}

	.farben {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		margin: 0.6rem 0 0;
		padding: 0;
		border: none;
	}

	.farben legend {
		margin-bottom: 0.4rem;
		padding: 0;
		font-weight: 600;
	}

	.farbe {
		margin: 0 !important;
		cursor: pointer;
	}

	/* Radio-Knopf unsichtbar, aber mit Tastatur bedienbar */
	.farbe input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}

	.kreis {
		display: block;
		width: 2rem;
		height: 2rem;
		border: 3px solid var(--c-weiss);
		border-radius: 50%;
		background: var(--farbe);
		box-shadow: 0 0 0 1px var(--c-rand);
	}

	.farbe input:checked + .kreis {
		box-shadow: 0 0 0 3px var(--c-dunkel);
	}

	.farbe input:focus-visible + .kreis {
		outline: 3px solid var(--c-fokus);
		outline-offset: 3px;
	}

	.vorschau {
		margin-left: 0.8rem;
	}

	.bild {
		margin-top: 1.6rem;
	}

	h3 {
		margin: 0 0 0.6rem;
		font-size: 1rem;
	}

	.bild-zeile {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
	}

	.datei-zeile {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
	}

	/* Feld unsichtbar, aber mit Tastatur erreichbar; das Label öffnet die Dateiauswahl */
	.datei {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}

	.datei-knopf {
		padding: 0.35rem 0.9rem;
		font-size: 0.9rem;
		cursor: pointer;
	}

	.datei:focus-visible + .datei-knopf {
		outline: 2px solid var(--c-fokus);
		outline-offset: 2px;
	}

	.datei[aria-invalid='true'] + .datei-knopf {
		border-color: var(--c-fehler);
		border-width: 2px;
	}

	.dateiname {
		font-size: 0.9rem;
		color: var(--c-text-grau);
	}

	.neu-vorschau {
		width: 3.5rem;
		height: 3.5rem;
		border-radius: 50%;
		object-fit: cover;
	}

	.hinweis {
		margin: 0.3rem 0 0.6rem;
		font-size: 0.85rem;
		color: var(--c-text-grau);
	}

	.entfernen-bild {
		margin: 0.6rem 0 0 4.5rem;
	}

	.text-knopf {
		padding: 0;
		border: none;
		background: none;
		font: inherit;
		font-size: 0.9rem;
		color: var(--c-text-grau);
		text-decoration: underline;
		cursor: pointer;
	}

	.text-knopf:hover {
		color: var(--c-fehler);
	}

	.unsichtbar {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	/* Am Desktop steht «Abmelden» schon in der Seitenleiste */
	.abmelden {
		display: none;
		margin: 0;
	}

	@media (max-width: 800px) {
		.abmelden {
			display: block;
		}
	}
</style>
