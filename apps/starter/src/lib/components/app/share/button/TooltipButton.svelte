<script lang="ts">
	import { mergeProps, type Tooltip as TooltipPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
	import { Kbd } from '#lib/components/ui/kbd/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';

	type TriggerProps = Record<string, unknown>;

	let {
		label,
		shortcut,
		trigger,
		side = 'top',
		sideOffset = 4,
		variant = 'ghost',
		size = 'sm',
		ref = $bindable(null),
		id,
		disabled,
		tabindex,
		onclick,
		type,
		children,
		...buttonProps
	}: ButtonProps & {
		label: string;
		shortcut?: string;
		trigger?: Snippet<[TriggerProps]>;
		side?: TooltipPrimitive.ContentProps['side'];
		sideOffset?: number;
	} = $props();
</script>

<Tooltip.Root>
	<Tooltip.Trigger
		id={id ?? undefined}
		{disabled}
		tabindex={tabindex ?? undefined}
		{onclick}
		type={type ?? 'button'}
		bind:ref
	>
		{#snippet child({ props }: { props: TriggerProps })}
			{@const tooltipId = props['aria-describedby']}
			{@const describedBy = [
				buttonProps['aria-describedby'],
				typeof tooltipId === 'string' ? tooltipId : undefined
			]
				.filter(Boolean)
				.join(' ')}
			{@const triggerProps = mergeProps(buttonProps, props, {
				'aria-label': buttonProps['aria-label'] ?? label,
				'aria-describedby': describedBy || undefined
			})}
			{#if trigger}
				{@render trigger(triggerProps)}
			{:else}
				<Button {...triggerProps} {variant} {size}>
					{#if children}{@render children()}{:else}{label}{/if}
				</Button>
			{/if}
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Content {side} {sideOffset}>
		{label}
		{#if shortcut}
			<Kbd aria-hidden={buttonProps['aria-keyshortcuts'] ? true : undefined}>{shortcut}</Kbd>
		{/if}
	</Tooltip.Content>
</Tooltip.Root>
