<script lang="ts">
	import AccountDropdown from '#lib/components/app/share/account/AccountDropdown.svelte';
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';
	import NavigationButton from './NavigationButton.svelte';
	import { primaryNavigation, settingsGeneralNavigation } from './navigation.js';

	const layout = getLayoutController();
	const LeftSidebar = $derived(layout.leftSidebar.component);
</script>

<aside class="sticky top-0 hidden h-dvh border-e bg-sidebar text-sidebar-foreground lg:flex">
	<div class="flex w-14 shrink-0 flex-col items-center p-2 pt-3">
		<nav aria-label="Primary navigation" class="grid gap-1">
			{#each primaryNavigation as item (item.id)}
				<NavigationButton {item} presentation="icon" onclick={() => layout.openLeftSidebar()} />
			{/each}
		</nav>
		<div class="mt-auto flex flex-col items-center gap-1">
			<NavigationButton
				item={settingsGeneralNavigation}
				presentation="icon"
				onclick={() => layout.openLeftSidebar()}
			/>
			<AccountDropdown placement="rail" />
		</div>
	</div>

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
