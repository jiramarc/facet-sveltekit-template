<script lang="ts">
	import ModeSwitcher from '#lib/components/app/share/mode-switcher/ModeSwitcher.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<main class="relative grid min-h-dvh place-items-center px-6 py-16">
	<div class="absolute top-6 right-6">
		<ModeSwitcher />
	</div>
	{@render children()}
</main>
