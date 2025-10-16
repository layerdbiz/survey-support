<script>
	let { title, description } = $props();
</script>

<div
	class="bg-white/90 backdrop-blur-lg p-6 rounded-lg border-2 border-white/20 flex flex-col justify-start min-h-[150px] text-black ring-3 ring-black/10"
>
	<h3 class="mb-3 text-xl font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
		{title}
	</h3>
	<p class="text-base leading-normal text-gray-700">
		{description}
	</p>
</div>
