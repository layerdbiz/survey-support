<script lang="ts">
	import Divider from '$lib/components/Divider.svelte';
	import { onMount } from 'svelte';

	let videoElement: HTMLVideoElement;
	let isPlaying = false;

	onMount(() => {
		if (videoElement) {
			videoElement.addEventListener('play', () => {
				isPlaying = true;
			});

			videoElement.addEventListener('pause', () => {
				isPlaying = false;
			});

			videoElement.addEventListener('ended', () => {
				isPlaying = false;
			});
		}
	});
</script>

<section
	id="about"
	class="min-h-svh flex flex-col items-center relative py-16 overflow-hidden bg-white"
>
	<Divider top invert shape="curve" fill="fill-black" width="110vw" />

	<div class="container relative z-10 sm:px-6 lg:px-8 w-full">
		<!-- Centered Section Header -->
		<div class="flex flex-col items-center justify-center text-center mb-16">
			<section>
				<h2 class="section-heading">Survey Support</h2>
				<div class="section-underline"></div>
				<p class="text-lg text-black/50 max-w-3xl mx-auto leading-relaxed">
					Professional surveying services with 30 years of precision and safety excellence.
				</p>
			</section>
			<section class="relative flex items-center justify-center py-30 sm:px-10 md:px-20 lg:px-50">
				<i class="square-grid absolute inset-0 -z-1"></i>

				<div class="relative group cursor-pointer">
					<!-- Left ball -->
					<div
						class="balls ball-left ball-left-animate {isPlaying ? '' : 'ball-paused'} {isPlaying
							? 'opacity-100'
							: 'opacity-0'} group-hover:opacity-100"
					></div>

					<!-- Right ball -->
					<div
						class="balls ball-right ball-right-animate {isPlaying ? '' : 'ball-paused'} {isPlaying
							? 'opacity-100'
							: 'opacity-0'} group-hover:opacity-100"
					></div>

					<video
						bind:this={videoElement}
						class="rounded-xl aspect-video ring-8 transition duration-1000 group-hover:ring-white/30 group-hover:duration-500 {isPlaying
							? 'ring-white/30'
							: 'ring-white/0'}"
						src="/survey-support-inc.mp4"
						controls
						playsinline
						preload="metadata"
						poster="/thumbnail.png"
					>
						<track
							kind="captions"
							src="/survey-support-inc.vtt"
							srclang="en"
							label="English captions"
						/>
					</video>
				</div>
			</section>
		</div>

		<!-- Section 1: Our Foundation -->
		<div class="mb-20">
			<div class="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
				<!-- Content -->
				<div class="mb-8 lg:mb-0">
					<h3 class="text-3xl font-bold text-gray-900 mb-6">Our Foundation</h3>
					<div class="prose prose-lg text-gray-700 space-y-4">
						<p class="text-lg leading-relaxed">
							Survey Support Inc. was established in 1995 as a sole proprietorship and incorporated
							in January of 1998. We have 30 years of providing precision surveying services to our
							valued clients in numerous refineries all over, while maintaining a perfect safety
							record.
						</p>
						<p class="text-lg leading-relaxed">
							Our objective is to provide our clients with quality surveying services and the
							assurance that they are getting professional services delivered in a timely manner. We
							take pride in our state-of-the-art facilities and modern equipment.
						</p>
					</div>
				</div>
				<!-- Image -->
				<div>
					<div class="overflow-hidden rounded-xl shadow-lg">
						<img src="/office.png" alt="Survey Support Inc. office" class="w-full h-auto" />
					</div>
				</div>
			</div>
		</div>

		<!-- Section 2: Field Excellence -->
		<div class="mb-20">
			<div class="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
				<!-- Content -->
				<div class="mb-8 lg:mb-0 lg:order-2">
					<h3 class="text-3xl font-bold text-gray-900 mb-6">Field Excellence</h3>
					<div class="prose prose-lg text-gray-700 space-y-4">
						<p class="text-lg leading-relaxed">
							Our skilled field teams utilize cutting-edge surveying technology and equipment to
							deliver precise measurements and data collection. From routine boundary surveys to
							complex industrial site mapping, we handle projects of all scales with unwavering
							accuracy.
						</p>
						<p class="text-lg leading-relaxed">
							We maintain a fleet of modern vehicles equipped with the latest surveying instruments,
							ensuring our teams can operate efficiently in any environment while maintaining the
							highest safety standards required in industrial settings.
						</p>
					</div>
				</div>
				<!-- Image -->
				<div class="lg:order-1">
					<div class="overflow-hidden rounded-xl shadow-lg">
						<img src="/field.png" alt="Survey Support field operations" class="w-full h-auto" />
					</div>
				</div>
			</div>
		</div>

		<!-- Section 3: Safety First -->
		<div class="mb-20">
			<div class="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
				<!-- Content -->
				<div class="mb-8 lg:mb-0">
					<h3 class="text-3xl font-bold text-gray-900 mb-6">Safety First</h3>
					<div class="prose prose-lg text-gray-700 space-y-4">
						<p class="text-lg leading-relaxed">
							The employees of SSI recognize the importance of safety in our industry today. It is
							our policy to abide by all safety rules and regulations of the general contractor to
							whom we will be performing work for. SSI maintains a zero-tolerance drug free
							environment.
						</p>
						<p class="text-lg leading-relaxed">
							This commitment to safety is achieved with pre-employment and random drug screening,
							comprehensive safety training, and continuous education. Our perfect safety record
							over 30 years demonstrates our unwavering dedication to protecting our team and
							clients.
						</p>
					</div>
				</div>
				<!-- Image -->
				<div>
					<div class="overflow-hidden rounded-xl shadow-lg">
						<img
							src="/work.png"
							alt="Survey Support safety and work commitment"
							class="w-full h-auto"
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
