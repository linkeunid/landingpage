<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { site } from '#lib/data/site.js';
	import Footer from '#lib/components/layout/Footer.svelte';

	// EN + ID, written per locale (not translated); 404 and 5xx get their own words, other 4xx share one
	const COPY = {
		en: {
			missing: ['This page doesn’t exist', 'The address may be mistyped, or the page has moved.'],
			broken: [
				'Something broke on our side',
				'It’s not you. Try again in a moment; if it keeps happening, write to'
			],
			other: ['This page can’t be shown', 'Check the address, or start again from the home page.'],
			home: 'Go to the home page',
			retry: 'Try again'
		},
		id: {
			missing: [
				'Halaman ini tidak ada',
				'Mungkin alamatnya salah ketik, atau halamannya sudah dipindah.'
			],
			broken: [
				'Ada yang rusak di sisi kami',
				'Bukan salahmu. Coba lagi sebentar lagi. Kalau masih terjadi, kirim email ke'
			],
			other: [
				'Halaman ini tidak bisa dibuka',
				'Periksa alamatnya, atau mulai lagi dari halaman utama.'
			],
			home: 'Ke halaman utama',
			retry: 'Coba lagi'
		}
	};

	const t = $derived(COPY[getLocale()]);
	const broken = $derived(page.status >= 500);
	const [heading, message] = $derived(
		broken ? t.broken : page.status === 404 ? t.missing : t.other
	);
</script>

<div class="page">
	<main class="error-page">
		<p class="error-page__status">{page.status}</p>
		<h1 class="error-page__title">{heading}</h1>
		<!-- the joint that didn't meet: the home page's planed rule, cut in two and offset -->
		<div class="error-page__joint" aria-hidden="true"><span></span><span></span></div>
		<p class="error-page__message">
			{message}
			{#if broken}<a class="error-page__email" href="mailto:{site.email}">{site.email}</a>.{/if}
		</p>
		{#if broken}
			<button type="button" class="error-page__act" onclick={() => location.reload()}>
				{t.retry}
			</button>
		{:else}
			<a class="error-page__act" href={resolve(localizeHref('/') as '/')}>{t.home}</a>
		{/if}
	</main>
	<Footer note="each piece cut to fit" />
</div>
