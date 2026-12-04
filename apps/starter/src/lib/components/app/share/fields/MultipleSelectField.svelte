<script lang="ts">
	import { XIcon } from '@lucide/svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import FieldFrame from './_FieldFrame.svelte';
	import SelectControl from './_SelectControl.svelte';
	import type { FieldControlAttributes, SelectFieldProps } from './types.js';

	let {
		label,
		id,
		description,
		error,
		required,
		class: className,
		'aria-label': ariaLabel,
		'aria-labelledby': labelledBy,
		'aria-describedby': describedBy,
		options,
		value = $bindable([]),
		name,
		disabled,
		placeholder = 'Select options',
		clearable = true
	}: SelectFieldProps & { value?: string[] } = $props();

	const selected = $derived(
		value.map((item) => ({
			value: item,
			label: options.find((option) => option.value === item)?.label ?? item
		}))
	);

	function toggle(item: string) {
		value = value.includes(item) ? value.filter((entry) => entry !== item) : [...value, item];
	}
</script>

<FieldFrame
	{label}
	{id}
	{description}
	{error}
	{required}
	class={className}
	aria-label={ariaLabel}
	aria-labelledby={labelledBy}
	aria-describedby={describedBy}
>
	{#snippet children(attributes: FieldControlAttributes)}
		<SelectControl
			{attributes}
			label={label || ariaLabel}
			{options}
			{disabled}
			{required}
			{placeholder}
			multiple
			selected={value}
			displayValue={selected.length ? selected.length + ' selected' : undefined}
			onSelect={toggle}
			onClear={clearable ? () => (value = []) : undefined}
		/>
		{#if selected.length}
			<ul
				class="flex flex-wrap gap-1"
				aria-label={label || ariaLabel ? 'Selected ' + (label || ariaLabel) : 'Selected options'}
			>
				{#each selected as item (item.value)}
					<li>
						<Badge variant="secondary">
							{item.label}
							{#if !disabled}
								<button
									type="button"
									aria-label={'Remove ' + item.label}
									class="rounded-sm outline-offset-2"
									onclick={(event) => {
										const list = event.currentTarget.closest('ul');
										const removeButtons = Array.from(list?.querySelectorAll('button') ?? []);
										const index = removeButtons.indexOf(event.currentTarget);
										const next = removeButtons[index + 1] ?? removeButtons[index - 1];
										(next ?? document.getElementById(attributes.id))?.focus();
										toggle(item.value);
									}}
								>
									<XIcon aria-hidden="true" class="size-3" />
								</button>
							{/if}
						</Badge>
						{#if name}
							<input type="hidden" {name} value={item.value} {disabled} />
						{/if}
					</li>
				{/each}
			</ul>
		{/if}
	{/snippet}
</FieldFrame>
