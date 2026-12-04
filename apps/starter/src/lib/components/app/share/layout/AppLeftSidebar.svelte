<script lang="ts">
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';
	import NavigationButton from './NavigationButton.svelte';
	import { primaryNavigation } from './navigation.js';

	const layout = getLayoutController();
	const LeftSidebar = $derived(layout.leftSidebar.component);
</script>

<aside class="sticky top-0 hidden h-dvh border-e bg-sidebar text-sidebar-foreground lg:flex">
	<nav
		aria-label="Primary navigation"
		class="flex w-14 shrink-0 flex-col items-center gap-1 p-2 pt-3"
	>
		{#each primaryNavigation as item (item.id)}
			<NavigationButton
				{item}
				presentation="icon"
				onclick={() => (layout.leftSidebar.open = true)}
			/>
		{/each}
	</nav>

	<div
		id="app-secondary-sidebar"
		class="shrink-0 overflow-hidden motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-in-out {layout
			.leftSidebar.open
			? 'w-75'
			: 'w-0'}"
		inert={!layout.leftSidebar.open}
		aria-hidden={!layout.leftSidebar.open}
	>
		<div class="h-full w-75 overflow-y-auto border-s p-4">
			<LeftSidebar />
		</div>
	</div>
</aside>
