<script>
	import Divider from '$lib/components/Divider.svelte';
	import Card from '$lib/components/Card.svelte';

	const services = [
		{
			title: 'Site Control',
			description: 'Precise points for layout. Ensures horizontal and vertical accuracy.'
		},
		{
			title: 'Staking Services',
			description: 'Marking locations for builds. Keeps everything on plan and spec.'
		},
		{
			title: 'Foundation Checks',
			description: 'Verify formwork position. Confirms layout before concrete pours.'
		},
		{
			title: 'As-Built Records',
			description: 'Final condition drawings. Provides essential project turnover docs.'
		},
		{
			title: 'Topo Surveys',
			description: 'Surface elevation data. Useful for reports and earthwork planning.'
		},
		{
			title: 'Pipe Locations',
			description: 'Precise tie-in spots. Tracks installed pipe with post-build checks.'
		},
		{
			title: 'Pipeline Layout',
			description: 'Staking for new pipes. Locating and tracking during construction.'
		},
		{
			title: '3D Scanning',
			description: 'Laser-based site models. Captures exact shapes for project analysis.'
		},
		{
			title: 'Drone Lidar',
			description: 'Large area mapping. Fast data collection for terrain and features.'
		}
	];
</script>

<section id="services" class="relative flex flex-col items-center justify-between gap-10">
	<i class="square-grid-yellow absolute inset-0"></i>
	<Divider reverse shape="curveInvert" width="110vw" />

	<div class="container relative pb-10">
		<div class="text-center">
			<h2 class="section-heading">Our Services</h2>
			<div class="section-underline"></div>
			<p class="text-lg text-black/50 max-w-3xl mx-auto leading-relaxed">
				We offer a wide variety of solutions tailored to your project needs
			</p>
		</div>
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
			{#each services as service}
				<Card title={service.title} description={service.description} />
			{/each}
		</div>
	</div>

	<Divider class="" invert shape="curveInvert" width="110vw" />
</section>
