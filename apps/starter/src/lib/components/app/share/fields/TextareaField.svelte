<script lang="ts">
	import { Textarea } from '#lib/components/ui/textarea/index.js';
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import FieldFrame from './_FieldFrame.svelte';
	import type { FieldProps } from './types.js';

	type Props = FieldProps &
		Omit<HTMLTextareaAttributes, keyof FieldProps | 'value'> & {
			value?: string;
		};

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
		value = $bindable(''),
		...textareaProps
	}: Props = $props();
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
		<Textarea {...textareaProps} {...attributes} {required} bind:value />
	{/snippet}
</FieldFrame>
