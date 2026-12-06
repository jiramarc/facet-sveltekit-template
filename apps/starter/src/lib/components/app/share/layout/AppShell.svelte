<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { onMount, type Snippet } from 'svelte';
	import {
		CommandController,
		setCommandController
	} from '#lib/commands/command.controller.svelte.js';
	import { registerAppCommands } from '#lib/commands/index.js';
	import {
		LayoutController,
		setLayoutController
	} from '#lib/states/layout/layout.controller.svelte.js';
	import { getViewportController } from '#lib/states/viewport/viewport.controller.svelte.js';
	import AppMobileNavigation from './AppMobileNavigation.svelte';
	import AppRightSidebar from './AppRightSidebar.svelte';
	import AppLeftSidebar from './AppLeftSidebar.svelte';
	import AppTopBar from './AppTopBar.svelte';

	let { children }: { children: Snippet } = $props();
	const layout = new LayoutController();
	setLayoutController(layout);

	const viewport = getViewportController();
	const commands = new CommandController();
	registerAppCommands(commands, layout, () => viewport.isDesktop);
	setCommandController(commands);

	onMount(() => {
		commands.isMac = /Mac/i.test(navigator.platform);
	});

	afterNavigate(() => {
		layout.tabletSidebarOpen = false;
	});
</script>

<svelte:window onkeydown={(event: KeyboardEvent) => commands.handleKeydown(event)} />

<div class="min-h-dvh lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto]">
	<AppLeftSidebar />

	<div class="min-w-0 pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
		<AppTopBar />
		{@render children()}
	</div>

	<AppRightSidebar />
	<AppMobileNavigation />
</div>
