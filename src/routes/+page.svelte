<script>
	import Header from '$lib/components/Header.svelte';
	import Hero from '$lib/components/pages/Hero.svelte';
	import About from '$lib/components/pages/About.svelte';
	import Services from '$lib/components/pages/Services.svelte';
	import Clients from '$lib/components/pages/Clients.svelte';
	import Team from '$lib/components/pages/Team.svelte';
	import Contact from '$lib/components/pages/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<Header />
<main class="flex-1">
	<Hero />
	<About />
	<Services />
	<Clients />
	<Team />
	<Contact />
</main>
<Footer />
