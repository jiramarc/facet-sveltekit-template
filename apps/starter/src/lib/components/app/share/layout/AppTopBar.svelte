<script lang="ts">
	import {
		MenuIcon,
		PanelLeftCloseIcon,
		PanelLeftOpenIcon,
		PanelRightCloseIcon,
		PanelRightOpenIcon
	} from '@lucide/svelte';
	import { getCommandController } from '#lib/commands/command.controller.svelte.js';
	import { toggleLeftSidebarShortcut } from '#lib/commands/toggle-left-sidebar.js';
	import { toggleRightSidebarShortcut } from '#lib/commands/toggle-right-sidebar.js';
	import AppSearchBar from '#lib/components/app/share/search/AppSearchBar.svelte';
	import TooltipButton from '#lib/components/app/share/button/TooltipButton.svelte';
	import AccountDropdown from '#lib/components/app/share/account/AccountDropdown.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Sheet from '#lib/components/ui/sheet/index.js';
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';
	import { getViewportController } from '#lib/states/viewport/viewport.controller.svelte.js';
	import NavigationButton from './NavigationButton.svelte';
	import { primaryNavigation } from './navigation.js';

	const layout = getLayoutController();
	const commands = getCommandController();
	const sidebarToggles = {
		left: {
			label: 'sidebar',
			controls: 'app-secondary-sidebar',
			shortcut: toggleLeftSidebarShortcut,
			OpenIcon: PanelLeftOpenIcon,
			CloseIcon: PanelLeftCloseIcon,
			toggle: () => layout.toggleLeftSidebar()
		},
		right: {
			label: 'right sidebar',
			controls: 'app-right-sidebar',
			shortcut: toggleRightSidebarShortcut,
			OpenIcon: PanelRightOpenIcon,
			CloseIcon: PanelRightCloseIcon,
			toggle: () => layout.toggleRightSidebar()
		}
	};
	const LeftSidebar = $derived(layout.leftSidebar.component);
	const viewport = getViewportController();

	$effect(() => {
		if (!viewport.isTablet && layout.tabletSidebarOpen) layout.tabletSidebarOpen = false;
	});
</script>

{#snippet sidebarToggle(side: 'left' | 'right')}
	{@const sidebar = side === 'left' ? layout.leftSidebar : layout.rightSidebar}
	{@const control = sidebarToggles[side]}
	{@const label = (sidebar.open ? 'Collapse ' : 'Expand ') + control.label}
	{#if sidebar.showToggle}
		<TooltipButton
			{label}
			shortcut={commands.shortcutLabel(control.shortcut)}
			size="icon"
			side="bottom"
			sideOffset={6}
			class="hidden lg:inline-flex"
			aria-controls={control.controls}
			aria-expanded={sidebar.open}
			aria-keyshortcuts={commands.shortcutAriaLabel(control.shortcut)}
			onclick={control.toggle}
		>
			{#if sidebar.open}
				<control.CloseIcon aria-hidden="true" />
			{:else}
				<control.OpenIcon aria-hidden="true" />
			{/if}
		</TooltipButton>
	{/if}
{/snippet}

<header
	class="sticky top-0 z-20 grid min-h-14 grid-cols-[minmax(2rem,1fr)_minmax(0,24rem)_minmax(2rem,1fr)] items-center gap-2 border-b bg-background px-4"
>
	<div class="flex items-center">
		<div class="hidden md:block lg:hidden">
			<Sheet.Root bind:open={layout.tabletSidebarOpen}>
				<Sheet.Trigger>
					{#snippet child({ props })}
						<Button
							{...props}
							type="button"
							variant="ghost"
							size="icon"
							aria-label="Open navigation"
						>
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

		{@render sidebarToggle('left')}
	</div>

	<AppSearchBar />

	<div class="flex items-center justify-end">
		{@render sidebarToggle('right')}
		<div class="lg:hidden">
			<AccountDropdown placement="topbar" />
		</div>
	</div>
</header>
