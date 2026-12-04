<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { cn } from '#lib/utils.js';
	import { getNavigationCurrent, toNavigationPath, type NavigationItem } from './navigation.js';

	let {
		item,
		presentation = 'row',
		includeDescendants,
		style,
		onclick
	}: {
		item: NavigationItem;
		presentation?: 'row' | 'icon' | 'tab';
		includeDescendants?: boolean;
		style?: string;
		onclick?: () => void;
	} = $props();

	const href = $derived(resolve(toNavigationPath(item.route)));
	const current = $derived(
		getNavigationCurrent(
			page.url,
			href,
			(includeDescendants ?? presentation !== 'row') && item.route !== '/'
		)
	);
</script>

{#snippet link(triggerProps: Record<PropertyKey, unknown>)}
	<Button
		{...triggerProps}
		{href}
		{style}
		variant="ghost"
		size={presentation === 'icon' ? 'icon-lg' : 'lg'}
		aria-label={presentation === 'icon' ? item.label : undefined}
		aria-current={current}
		class={cn(
			presentation === 'row' && 'justify-start',
			presentation === 'tab' && 'row-start-1 h-full min-w-0 flex-col gap-1 px-1 text-xs',
			presentation === 'tab' && !current && 'text-muted-foreground',
			presentation === 'tab' && current && 'font-semibold',
			current &&
				'bg-primary/10 text-primary-foreground hover:bg-primary/15 hover:text-primary-foreground dark:text-primary dark:hover:bg-primary/15 dark:hover:text-primary'
		)}
	>
		<item.icon aria-hidden="true" class={presentation === 'row' ? 'size-4' : 'size-5'} />
		{#if presentation !== 'icon'}
			<span class="max-w-full min-w-0 truncate">{item.label}</span>
		{/if}
	</Button>
{/snippet}

{#if presentation === 'icon'}
	<Tooltip.Root>
		<Tooltip.Trigger {onclick}>
			{#snippet child({ props }: { props: Record<PropertyKey, unknown> })}
				{@render link(props)}
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content side="right" sideOffset={8}>{item.label}</Tooltip.Content>
	</Tooltip.Root>
{:else}
	{@render link({ onclick })}
{/if}
