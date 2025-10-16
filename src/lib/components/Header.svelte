<script lang="ts">
	import { onMount } from 'svelte';

	let isMenuOpen = false;
	let scrollY = 0;
	let activeSection = 'home';

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	function closeMenu() {
		isMenuOpen = false;
	}

	function updateActiveSection() {
		const sections = [
			{ id: 'home', navId: 'home' },
			{ id: 'about', navId: 'about' },
			{ id: 'services', navId: 'services' },
			{ id: 'clients', navId: 'clients' },
			{ id: 'team', navId: 'team' },
			{ id: 'contact', navId: 'contact' }
		];

		const scrollTop = window.scrollY + 100;
		let currentSection = 'home';

		// Find the section that best matches the current scroll position
		for (let i = sections.length - 1; i >= 0; i--) {
			const section = sections[i];
			const element = document.getElementById(section.id);

			if (element) {
				const sectionTop = element.offsetTop;

				// If we've scrolled past the top of this section, it's the current one
				if (scrollTop >= sectionTop) {
					currentSection = section.navId;
					break;
				}
			}
		}

		// Update the reactive variable directly
		activeSection = currentSection;
	}

	onMount(() => {
		// Initial check
		updateActiveSection();

		// Direct scroll handler - no throttling for better responsiveness
		const handleScroll = () => {
			updateActiveSection();
		};

		// Add scroll listener
		window.addEventListener('scroll', handleScroll, { passive: true });

		// Also check on resize in case layout changes
		window.addEventListener('resize', updateActiveSection, { passive: true });

		// Cleanup
		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', updateActiveSection);
		};
	});

	// Combined responsive header class
	$: headerClass = `container fixed top-4 left-4 right-4 z-[9999] transition-all duration-300 rounded-2xl ${
		scrollY > 50 ? 'bg-black/80 backdrop-blur-md ring-3 ring-black ' : ''
	}`;
</script>

<svelte:window bind:scrollY />

<header
	class="header {headerClass} {isMenuOpen ? 'bg-black/80 backdrop-blur-md ring-3 ring-black' : ''}"
>
	<nav class="flex items-center justify-between py-2 md:py-2" aria-label="Global">
		<a
			href="tel:+14098320784"
			class="md:hidden flex items-center text-sm font-semibold py-2.5 rounded-md transition-all duration-200 text-white"
			aria-label="Call Survey Support Inc."
		>
			<svg
				class="h-6 w-6"
				fill="currentColor"
				viewBox="0 0 24 24"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498A1 1 0 0 1 21 17v2a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z"
				/>
			</svg>
		</a>
		<!-- Logo and Company Info -->
		<a href="/" class="flex items-center scale-150 md:translate-x-3">
			<h1 class="sr-only">Survey Support Inc.</h1>
			<img src="/logo.svg" alt="Survey Support Inc. Logo" class="h-10 w-auto" />
		</a>

		<!-- Desktop Navigation -->
		<div class="hidden md:flex items-center gap-10 flex-shrink-0">
			<a
				href="/"
				class="transition-all duration-300 relative py-3 font-semibold hover:text-yellow-400 {activeSection ===
				'home'
					? 'text-white after:absolute after:bottom-0 after:left-0 md:after:left-0 after:w-full after:h-0.75 after:bg-yellow-400 after:rounded-full'
					: 'text-white'}">Home</a
			>
			<a
				href="#about"
				class="transition-all duration-300 relative py-3 font-semibold hover:text-yellow-400 {activeSection ===
				'about'
					? 'text-white after:absolute after:bottom-0 after:left-0 md:after:left-0 after:w-full after:h-0.75 after:bg-yellow-400 after:rounded-full'
					: 'text-white'}">About</a
			>
			<a
				href="#services"
				class="transition-all duration-300 relative py-3 font-semibold hover:text-yellow-400 {activeSection ===
				'services'
					? 'text-white after:absolute after:bottom-0 after:left-0 md:after:left-0 after:w-full after:h-0.75 after:bg-yellow-400 after:rounded-full'
					: 'text-white'}">Services</a
			>
			<a
				href="#clients"
				class="transition-all duration-300 relative py-3 font-semibold hover:text-yellow-400 {activeSection ===
				'clients'
					? 'text-white after:absolute after:bottom-0 after:left-0 md:after:left-0 after:w-full after:h-0.75 after:bg-yellow-400 after:rounded-full'
					: 'text-white'}">Clients</a
			>
			<a
				href="#team"
				class="transition-all duration-300 relative py-3 font-semibold hover:text-yellow-400 {activeSection ===
				'team'
					? 'text-white after:absolute after:bottom-0 after:left-0 md:after:left-0 after:w-full after:h-0.75 after:bg-yellow-400 after:rounded-full'
					: 'text-white'}">Team</a
			>
			<a
				href="#contact"
				class="hidden md:flex items-center text-sm font-semibold px-3.5 py-2.5 rounded-md transition-all duration-200 shadow-sm bg-yellow-300 hover:bg-yellow-400 text-black"
			>
				<svg
					class="h-4 w-4 scale-125 mr-2.5"
					fill="black"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498A1 1 0 0 1 21 17v2a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z"
					/>
				</svg>
				(409) 832-0784
			</a>
		</div>

		<!-- Mobile menu button -->
		<div class="md:hidden">
			<button
				on:click={toggleMenu}
				class="text-white hover:text-yellow-400 focus:outline-none focus:text-yellow-400 transition duration-150 ease-in-out"
				aria-label="Toggle menu"
			>
				<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					{#if isMenuOpen}
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 18L18 6M6 6l12 12"
						/>
					{:else}
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h16M4 18h16"
						/>
					{/if}
				</svg>
			</button>
		</div>
	</nav>

	<!-- Mobile Navigation -->
	{#if isMenuOpen}
		<div class="md:hidden mt-2 mx-2 mb-2">
			<div class="flex flex-col">
				<a
					href="/"
					on:click={(e) => {
						closeMenu();
					}}
					class="block py-3 px-4 rounded-lg transition-all duration-300 relative font-semibold {activeSection ===
					'home'
						? 'text-black bg-yellow-400'
						: 'text-white'}">Home</a
				>
				<a
					href="#about"
					on:click={closeMenu}
					class="block py-3 px-4 rounded-lg transition-all duration-300 relative font-semibold {activeSection ===
					'about'
						? 'text-black bg-yellow-400'
						: 'text-white'}">About</a
				>
				<a
					href="#services"
					on:click={closeMenu}
					class="block py-3 px-4 rounded-lg transition-all duration-300 relative font-semibold {activeSection ===
					'services'
						? 'text-black bg-yellow-400'
						: 'text-white'}">Services</a
				>
				<a
					href="#clients"
					on:click={closeMenu}
					class="block py-3 px-4 rounded-lg transition-all duration-300 relative font-semibold {activeSection ===
					'clients'
						? 'text-black bg-yellow-400'
						: 'text-white'}">Clients</a
				>
				<a
					href="#team"
					on:click={closeMenu}
					class="block py-3 px-4 rounded-lg transition-all duration-300 relative font-semibold {activeSection ===
					'team'
						? 'text-black bg-yellow-400'
						: 'text-white'}">Team</a
				>
				<a
					href="#contact"
					on:click={closeMenu}
					class="block py-3 px-4 rounded-lg transition-all duration-300 relative font-semibold {activeSection ===
					'contact'
						? 'text-black bg-yellow-400'
						: 'text-white'}">Contact</a
				>
			</div>
		</div>
	{/if}
</header>
