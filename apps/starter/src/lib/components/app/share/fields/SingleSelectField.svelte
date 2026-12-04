<script lang="ts">
	import FieldFrame from './_FieldFrame.svelte';
	import SelectControl from './_SelectControl.svelte';
	import type { SelectFieldProps } from './types.js';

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
		value = $bindable(null),
		name,
		disabled,
		placeholder = 'Select an option',
		clearable = true
	}: SelectFieldProps & { value?: string | null } = $props();

	const displayValue = $derived(
		options.find((option) => option.value === value)?.label ?? value ?? undefined
	);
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
	{#snippet children(attributes)}
		<SelectControl
			{attributes}
			label={label || ariaLabel}
			{options}
			{disabled}
			{required}
			{placeholder}
			{displayValue}
			selected={value === null ? [] : [value]}
			onSelect={(selected: string) => {
				value = selected;
			}}
			onClear={clearable ? () => (value = null) : undefined}
		/>
		{#if name}
			<input type="hidden" {name} value={value ?? ''} {disabled} />
		{/if}
	{/snippet}
</FieldFrame>
