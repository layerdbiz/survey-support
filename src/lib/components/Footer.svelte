<script>
	import Divider from '$lib/components/Divider.svelte';
	import Copyright from '$lib/components/Copyright.svelte';
	import { Copy } from 'lucide-svelte';
</script>

<!-- <Divider flip reverse shape="curve" fill="fill-blue-950" width="110vw" /> -->
<footer class="bg-blue-950 relative">
	<Divider flip reverse classSvg="fill-blue-950" fill="bg-white" shape="curve" width="110vw" />
	<div class="container">
		<div class="flex flex-col items-center justify-center">
			<!-- Company Info -->
			<a href="/" class="flex items-center justify-center">
				<img src="/logo.svg" alt="Survey Support Inc. Logo" class="h-14 w-auto" />
			</a>
			<!-- Copyright -->
			<Copyright class="text-white/50 text-sm">
				Survey Support Inc. All rights reserved.<br />
				Licensed Professional Construction Surveyors in Texas
			</Copyright>
		</div>
	</div>
</footer>
