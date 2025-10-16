<script>
	import Stat from '$lib/components/Stat.svelte';
</script>

<section
	id="home"
	class="relative min-h-svh flex flex-col items-center justify-between overflow-hidden"
>
	<!-- Background Image with Enhanced Overlay -->
	<div class="absolute inset-0 z-0">
		<!-- Background Image -->
		<img
			src="/survey-support-truck.png"
			alt="Survey Support truck in the field"
			class="w-full h-full object-cover object-[50%_45%] scale-125 md:scale-100"
		/>
		<div class="absolute inset-0 bg-radial -from-black to-80% to-black"></div>
	</div>

	<!-- Hero Content -->
	<div
		class="relative z-10 w-full max-w-7xl flex flex-col items-center justify-between text-center min-h-svh pt-30 pb-20 md:py-30"
	>
		<!-- Heading -->
		<div class="flex flex-col items-center gap-8">
			<h2 class="text-3xl sm:text-4xl md:text-7xl font-bold">
				<span class="text-white">Construction</span><br />
				<span
					class="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent"
				>
					Surveying Services
				</span>
			</h2>
			<p class="text-xs md:text-lg text-white/90 leading-relaxed">
				Our mission is to assist clients in attaining a competitive<br />advantage by delivering
				quality services of unmatched value.
			</p>
		</div>

		<!-- Enhanced Key Stats -->
		<section class="flex flex-col gap-8 px-4">
			<div class="flex gap-4 md:gap-10 items-center justify-center">
				<div class="text-center group">
					<div class="text-3xl md:text-5xl font-bold text-yellow-300 mb-2">25+</div>
					<div class="text-white/70 font-medium text-xs md:text-base whitespace-nowrap">
						Years Experience
					</div>
				</div>
				<div class="text-center group">
					<div class="text-3xl md:text-5xl font-bold text-yellow-300 mb-2">100+</div>
					<div class="text-white/70 font-medium text-xs md:text-base whitespace-nowrap">
						Projects Completed
					</div>
				</div>
				<div class="text-center group">
					<div class="text-3xl md:text-5xl font-bold text-yellow-300 mb-2">100%</div>
					<div class="text-white/70 font-medium text-xs md:text-base whitespace-nowrap">
						Client Satisfaction
					</div>
				</div>
			</div>

			<!-- Buttons Section -->
			<div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
				<a
					href="#contact"
					class="w-full sm:w-auto group btn-primary text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-8 py-3 lg:py-4 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-center rounded-md"
				>
					<span class="flex items-center justify-center">
						Contact Us
						<svg
							class="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M13 7l5 5m0 0l-5 5m5-5H6"
							/>
						</svg>
					</span>
				</a>
				<a
					href="#about"
					class="w-full sm:w-auto group btn-secondary text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-8 py-3 lg:py-4 bg-white hover:bg-gray-100 text-black font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-center rounded-md"
				>
					<span class="flex items-center justify-center">
						Our Services
						<svg
							class="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M19 9l-7 7-7-7"
							/>
						</svg>
					</span>
				</a>
			</div>
		</section>
	</div>

	<!-- Animated Arrow pointing down -->
	<div
		class="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce"
	>
		<a
			href="#about"
			aria-label="Scroll down to About section"
			class="text-white hover:text-yellow-400 transition-colors duration-300"
		>
			<svg
				class="w-5 h-5 sm:w-6 sm:h-6 mx-auto"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M19 14l-7 7m0 0l-7-7m7 7V3"
				></path>
			</svg>
		</a>
	</div>
</section>
