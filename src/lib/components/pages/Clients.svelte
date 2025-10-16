<script>
	import Divider from '$lib/components/Divider.svelte';

	/** @type {Array<{name: string, logo: string}>} */
	let clients = $state([]);

	/**
	 * @returns {Promise<Array<{name: string, logo: string}>>}
	 */
	async function loadClients() {
		const response = await fetch('/api/clients');
		if (!response.ok) {
			throw new Error('Failed to fetch clients');
		}
		return response.json();
	}

	const clientsPromise = loadClients();
</script>

<section id="clients" class="min-h-svh flex items-center relative py-16 overflow-hidden bg-white">
	<Divider bottom reverse shape="curve" fill="fill-gray-50" width="110vw" />

	<div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
		<!-- Header Section -->
		<div class="text-center mb-24">
			<h2 class="section-heading">Clients</h2>
			<div class="section-underline"></div>
			<p class="text-lg text-black/50 max-w-3xl mx-auto leading-relaxed">
				Trusted by big names in the industry
			</p>
		</div>

		<!-- Clients Logo Grid -->
		{#await clientsPromise}
			<div class="text-center py-12">
				<div
					class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"
				></div>
				<p class="mt-4 text-gray-500">Loading clients...</p>
			</div>
		{:then clients}
			{#if clients.length === 0}
				<div class="text-center py-12">
					<p class="text-gray-500">No client logos found</p>
				</div>
			{:else}
				<div
					class="container grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 md:gap-20 justify-center items-center"
				>
					{#each clients as client}
						<div class="flex justify-center items-center max-w-30">
							<img
								src={client.logo}
								alt={`${client.name} Logo`}
								class="max-w-full"
								loading="lazy"
							/>
						</div>
					{/each}
				</div>
			{/if}
		{:catch error}
			<div class="text-center py-12">
				<p class="text-red-500">Error loading the clients: {error.message}</p>
			</div>
		{/await}
	</div>
</section>
