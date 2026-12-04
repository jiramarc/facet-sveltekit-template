<script lang="ts">
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';

	const layout = getLayoutController();
	const RightSidebar = $derived(layout.rightSidebar.component);
</script>

<aside
	id="app-right-sidebar"
	aria-label="Context sidebar"
	class="sticky top-0 h-dvh overflow-hidden bg-sidebar text-sidebar-foreground motion-safe:transition-[width] motion-safe:duration-200 motion-safe:ease-in-out max-lg:hidden {layout
		.rightSidebar.open
		? 'w-75'
		: 'w-0'}"
	inert={!layout.rightSidebar.open}
	aria-hidden={!layout.rightSidebar.open}
>
	<div class="h-full w-75 overflow-y-auto border-s p-4">
		<RightSidebar />
	</div>
</aside>
