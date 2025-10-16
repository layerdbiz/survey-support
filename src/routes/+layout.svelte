<script>
	import '../app.css';
	import { page } from '$app/state';

	let { children } = $props();
</script>

<svelte:head>
	<title>Survey Support Inc. | Construction Surveying Services</title>
	<meta
		name="description"
		content="Survey Support Inc. provides professional surveying, construction staking, boundary surveys, and industrial layout services in Texas and Iowa."
	/>
	<meta
		name="keywords"
		content="surveying, construction staking, boundary surveys, industrial layout, Texas surveying, professional surveying services"
	/>
	<meta property="og:title" content="Survey Support Inc. | Construction Surveying Services" />
	<meta
		property="og:description"
		content="Survey Support Inc. provides professional surveying, construction staking, boundary surveys, and industrial layout services in Texas and Iowa."
	/>
	<meta property="og:type" content="website" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<link rel="icon" href="/favicon.svg" />
	<meta property="og:url" content={page.url.href} />
	<meta property="og:image" content="{page.url.origin}/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Survey Support Inc. Construction Surveying Services" />
</svelte:head>

<div class="min-h-svh flex flex-col bg-gray-50 text-black">
	{@render children()}
</div>
