<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { EllipsisIcon, SquareArrowRightExitIcon } from '@lucide/svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { appConfig } from '#lib/app.config.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Command from '#lib/components/ui/command/index.js';
	import * as Drawer from '#lib/components/ui/drawer/index.js';
	import NavigationButton from './NavigationButton.svelte';
	import {
		allNavigation,
		homeNavigation,
		primaryNavigation,
		toNavigationPath
	} from './navigation.js';

	const tabletOrLarger = new MediaQuery('(min-width: 48rem)');
	let open = $state(false);
	const slots = appConfig.navigation.mobileSlots.map((id) =>
		primaryNavigation.find((item) => item.id !== 'home' && item.id === id)
	);

	$effect(() => {
		if (tabletOrLarger.current && open) open = false;
	});

	async function navigate(route: (typeof allNavigation)[number]['route']) {
		open = false;
		await goto(resolve(toNavigationPath(route)));
	}
</script>

{#snippet tab(item: (typeof primaryNavigation)[number], column: number)}
	<NavigationButton {item} presentation="tab" style={'grid-column: ' + column} />
{/snippet}

<nav
	aria-label="Mobile navigation"
	class="fixed inset-x-0 bottom-0 z-30 grid h-[calc(4rem+env(safe-area-inset-bottom))] grid-cols-5 gap-1 border-t bg-background px-2 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom))] md:hidden"
>
	{@render tab(homeNavigation, 1)}
	{#each slots as item, index (index)}
		{#if item}{@render tab(item, index + 2)}{/if}
	{/each}

	<Drawer.Root bind:open>
		<Drawer.Trigger
			class="col-start-5 row-start-1 flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-xs text-muted-foreground outline-offset-1 hover:bg-accent"
		>
			<EllipsisIcon aria-hidden="true" class="size-5" />
			<span>More</span>
		</Drawer.Trigger>
		<Drawer.Content class="pb-[env(safe-area-inset-bottom)]">
			<Drawer.Header>
				<Drawer.Title>More</Drawer.Title>
				<Drawer.Description class="sr-only">Search and open any app route.</Drawer.Description>
			</Drawer.Header>
			<div class="px-4">
				<Command.Root label="Search app routes">
					<Command.Input placeholder="Search routes…" />
					<Command.List>
						<Command.Empty>No routes found.</Command.Empty>
						<Command.Group>
							{#each allNavigation as item (item.id)}
								<Command.Item value={item.label} onSelect={() => navigate(item.route)}>
									<item.icon aria-hidden="true" class="size-4" />
									{item.label}
								</Command.Item>
							{/each}
						</Command.Group>
					</Command.List>
				</Command.Root>
			</div>
			<Drawer.Footer>
				<form method="POST" action={resolve('/auth/logout')}>
					<Button type="submit" variant="outline" class="w-full">
						<SquareArrowRightExitIcon aria-hidden="true" />
						Sign out
					</Button>
				</form>
			</Drawer.Footer>
		</Drawer.Content>
	</Drawer.Root>
</nav>
