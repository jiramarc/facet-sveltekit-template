<script lang="ts">
	import {
		MenuIcon,
		PanelLeftCloseIcon,
		PanelLeftOpenIcon,
		PanelRightCloseIcon,
		PanelRightOpenIcon
	} from '@lucide/svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import AccountDropdown from '#lib/components/app/share/account/AccountDropdown.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Sheet from '#lib/components/ui/sheet/index.js';
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';
	import NavigationButton from './NavigationButton.svelte';
	import { primaryNavigation } from './navigation.js';

	const layout = getLayoutController();
	const LeftSidebar = $derived(layout.leftSidebar.component);
	const tablet = new MediaQuery('(48rem <= width < 64rem)');

	$effect(() => {
		if (!tablet.current && layout.tabletSidebarOpen) layout.tabletSidebarOpen = false;
	});
</script>

<header class="sticky top-0 z-20 flex min-h-14 items-center gap-2 border-b bg-background px-4">
	<div class="hidden md:block lg:hidden">
		<Sheet.Root bind:open={layout.tabletSidebarOpen}>
			<Sheet.Trigger>
				{#snippet child({ props })}
					<Button {...props} type="button" variant="ghost" size="icon" aria-label="Open navigation">
						<MenuIcon aria-hidden="true" />
					</Button>
				{/snippet}
			</Sheet.Trigger>
			<Sheet.Content side="left">
				<Sheet.Header>
					<Sheet.Title>Navigation</Sheet.Title>
					<Sheet.Description class="sr-only">Choose a destination in the app.</Sheet.Description>
				</Sheet.Header>
				<div class="space-y-4 overflow-y-auto px-4 pb-4">
					<nav aria-label="Primary navigation" class="grid gap-1">
						{#each primaryNavigation as item (item.id)}
							<NavigationButton
								{item}
								includeDescendants
								onclick={() => (layout.tabletSidebarOpen = false)}
							/>
						{/each}
					</nav>
					<div class="border-t pt-4">
						<LeftSidebar />
					</div>
				</div>
			</Sheet.Content>
		</Sheet.Root>
	</div>

	{#if layout.leftSidebar.showToggle}
		<Button
			type="button"
			variant="ghost"
			size="icon"
			class="hidden lg:inline-flex"
			aria-controls="app-secondary-sidebar"
			aria-expanded={layout.leftSidebar.open}
			aria-label={layout.leftSidebar.open ? 'Collapse sidebar' : 'Expand sidebar'}
			onclick={() => layout.toggleLeftSidebar()}
		>
			{#if layout.leftSidebar.open}
				<PanelLeftCloseIcon aria-hidden="true" />
			{:else}
				<PanelLeftOpenIcon aria-hidden="true" />
			{/if}
		</Button>
	{/if}

	{#if layout.rightSidebar.showToggle}
		<Button
			type="button"
			variant="ghost"
			size="icon"
			class="ms-auto hidden lg:inline-flex"
			aria-controls="app-right-sidebar"
			aria-expanded={layout.rightSidebar.open}
			aria-label={layout.rightSidebar.open ? 'Collapse right sidebar' : 'Expand right sidebar'}
			onclick={() => layout.toggleRightSidebar()}
		>
			{#if layout.rightSidebar.open}
				<PanelRightCloseIcon aria-hidden="true" />
			{:else}
				<PanelRightOpenIcon aria-hidden="true" />
			{/if}
		</Button>
	{/if}
	<div class="ms-auto lg:hidden">
		<AccountDropdown placement="topbar" />
	</div>
</header>
