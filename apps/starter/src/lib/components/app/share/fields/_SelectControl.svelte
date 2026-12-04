<script lang="ts">
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
	import XIcon from '@lucide/svelte/icons/x';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Command from '#lib/components/ui/command/index.js';
	import * as Popover from '#lib/components/ui/popover/index.js';
	import { cn } from '#lib/utils.js';
	import type { FieldControlAttributes, SelectOption } from './types.js';

	let {
		attributes,
		label,
		options,
		selected,
		displayValue,
		disabled,
		required,
		multiple,
		placeholder,
		onSelect,
		onClear
	}: {
		attributes: FieldControlAttributes;
		label: string;
		options: readonly SelectOption[];
		selected: readonly string[];
		displayValue?: string;
		disabled?: boolean;
		required?: boolean;
		multiple?: boolean;
		placeholder: string;
		onSelect: (value: string) => void;
		onClear?: () => void;
	} = $props();

	let open = $state(false);
	let trigger = $state<HTMLButtonElement | null>(null);
</script>

<div class="flex min-w-0 gap-1">
	<Popover.Root bind:open>
		<Popover.Trigger
			bind:ref={trigger}
			type="button"
			role="combobox"
			{...attributes}
			aria-required={required}
			{disabled}
		>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="outline"
					class={cn(
						'min-w-0 flex-1 justify-between font-normal',
						!displayValue && 'text-muted-foreground'
					)}
				>
					<span class="truncate">{displayValue || placeholder}</span>
					<ChevronsUpDownIcon aria-hidden="true" class="opacity-60" />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content align="start" class="w-(--bits-popover-anchor-width) min-w-40 p-0">
			<Command.Root label={'Search ' + label}>
				<Command.Input placeholder="Search options…" />
				<Command.List>
					<Command.Empty>No options found.</Command.Empty>
					<Command.Group>
						{#each options as option (option.value)}
							{@const checked = selected.includes(option.value)}
							<Command.Item
								value={option.value}
								keywords={[option.label]}
								disabled={option.disabled}
								data-checked={checked}
								onSelect={() => {
									onSelect(option.value);
									if (!multiple) open = false;
								}}
							>
								{option.label}
								{#if checked}<span class="sr-only"> (selected)</span>{/if}
							</Command.Item>
						{/each}
					</Command.Group>
				</Command.List>
			</Command.Root>
		</Popover.Content>
	</Popover.Root>
	{#if onClear && selected.length && !disabled}
		<Button
			type="button"
			variant="ghost"
			size="icon"
			aria-label={'Clear ' + label}
			onclick={() => {
				onClear?.();
				trigger?.focus();
			}}
		>
			<XIcon aria-hidden="true" />
		</Button>
	{/if}
</div>
