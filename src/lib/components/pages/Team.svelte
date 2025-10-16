<script>
	import Divider from '$lib/components/Divider.svelte';
</script>

<section id="team" class="min-h-svh flex flex-col justify-center bg-gray-50 py-20 relative">
	<div class="container">
		<div class="text-center mb-16 px-4 md:px-8">
			<h2 class="section-heading">OUR TEAM</h2>
			<div class="section-underline"></div>
			<p class="text-lg text-black/50 max-w-3xl mx-auto leading-relaxed">
				With over 20 survey crews available, all of which have extensive experience in civil
				surveying, SSI has the capability to support any size project.
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16 px-4">
			<!-- Russell Koch -->
			<div class="bg-white rounded-xl p-8 text-center">
				<div class="relative mb-6">
					<img
						src="/russel.png"
						alt="Russell Koch"
						class="w-52 h-52 rounded-full object-cover mx-auto bg-gradient-to-br from-white to-gray-300 border-2 border-white ring-4 ring-yellow-300/0"
					/>
				</div>
				<h3 class="text-2xl font-bold text-gray-900 mb-2">Russell Koch</h3>
				<p
					class="text-blue-700 font-semibold text-lg mb-3 bg-blue-50 px-4 py-2 rounded-lg inline-block"
				>
					Owner/President
				</p>
				<p class="text-black/50 leading-relaxed mb-4">Over 30 years of surveying experience</p>
				<div class="flex justify-center space-x-2">
					<span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Leadership</span>
					<span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">30+ Years</span>
				</div>
			</div>

			<!-- Cody Koch -->
			<div class="bg-white rounded-xl p-8 text-center">
				<div class="relative mb-6">
					<img
						src="/cody.png"
						alt="Cody Koch"
						class="w-52 h-52 rounded-full object-cover mx-auto bg-gradient-to-br from-white to-gray-300 border-2 border-white ring-4 ring-yellow-300/0"
					/>
				</div>
				<h3 class="text-2xl font-bold text-gray-900 mb-2">Cody Koch</h3>
				<p
					class="text-blue-700 font-semibold text-lg mb-3 bg-blue-50 px-4 py-2 rounded-lg inline-block"
				>
					VP of Operations
				</p>
				<p class="text-black/50 leading-relaxed mb-4">Over 12 years of surveying experience</p>
				<div class="flex justify-center space-x-2">
					<span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Operations</span>
					<span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">12+ Years</span>
				</div>
			</div>
		</div>
	</div>

	<!-- Team Group Photo - Full Width Below Individual Members -->
	<div class="w-full px-10">
		<div class="relative w-full">
			<img src="/team-cutout.png" alt="Survey Support Inc. Team" class="w-full" />
		</div>
		<div class="text-center mt-8 max-w-4xl mx-auto px-4">
			<p class="text-black/50 leading-relaxed"></p>
		</div>
	</div>
</section>
