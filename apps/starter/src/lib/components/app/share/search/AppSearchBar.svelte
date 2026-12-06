<script lang="ts">
	import { SearchIcon } from '@lucide/svelte';
	import { getCommandController } from '#lib/commands/command.controller.svelte.js';
	import { openSearchShortcut } from '#lib/commands/open-search.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Command from '#lib/components/ui/command/index.js';
	import { Kbd } from '#lib/components/ui/kbd/index.js';

	const controller = getCommandController();
	const groups = ['Navigation', 'Appearance', 'App actions'] as const;
	const available = $derived(
		controller.commands.filter((command) => command.isAvailable?.() !== false)
	);
	let query = $state('');

	function select(id: string) {
		controller.searchOpen = false;
		query = '';
		void controller.run(id);
	}
</script>

<Command.Dialog
	bind:open={controller.searchOpen}
	title="Search app"
	description="Search app routes, appearance modes, and actions."
	label="Search app commands"
	onOpenChange={(open) => {
		if (!open) query = '';
	}}
>
	{#snippet trigger(props: Record<PropertyKey, unknown>)}
		<Button
			{...props}
			variant="outline"
			class="w-full min-w-0 justify-start"
			aria-keyshortcuts={controller.shortcutAriaLabel(openSearchShortcut)}
		>
			<SearchIcon aria-hidden="true" />
			<span class="truncate">Search app</span>
			<Kbd class="ms-auto hidden sm:inline-flex" aria-hidden="true">
				{controller.shortcutLabel(openSearchShortcut)}
			</Kbd>
		</Button>
	{/snippet}

	<Command.Input bind:value={query} placeholder="Search app…" />
	<Command.List>
		<Command.Empty>No matching routes or commands.</Command.Empty>
		{#each groups as group (group)}
			{@const items = available.filter((command) => command.group === group)}
			{#if items.length}
				<Command.Group heading={group}>
					{#each items as command (command.id)}
						<Command.Item
							value={command.id}
							keywords={[command.label, ...(command.keywords ?? [])]}
							data-checked={command.checked?.()}
							aria-keyshortcuts={command.shortcut
								? controller.shortcutAriaLabel(command.shortcut)
								: undefined}
							onSelect={() => select(command.id)}
						>
							<command.icon aria-hidden="true" />
							{command.label}
							{#if command.shortcut}
								<Command.Shortcut aria-hidden="true">
									{controller.shortcutLabel(command.shortcut)}
								</Command.Shortcut>
							{/if}
						</Command.Item>
					{/each}
				</Command.Group>
			{/if}
		{/each}
	</Command.List>
</Command.Dialog>
