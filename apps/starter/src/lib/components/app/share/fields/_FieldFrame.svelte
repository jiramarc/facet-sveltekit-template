<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import type { Snippet } from 'svelte';
	import type { FieldControlAttributes, FieldProps } from './types.js';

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
		children
	}: FieldProps & { children: Snippet<[FieldControlAttributes]> } = $props();

	const generatedId = $props.id();
	const controlId = $derived(id ?? generatedId);
	const descriptionId = $derived(controlId + '-description');
	const errorId = $derived(controlId + '-error');
	const attributes: FieldControlAttributes = $derived({
		id: controlId,
		'aria-label': ariaLabel,
		'aria-labelledby': labelledBy,
		'aria-describedby':
			[describedBy, description && descriptionId, error && errorId].filter(Boolean).join(' ') ||
			undefined,
		'aria-invalid': error ? true : undefined
	});
</script>

<Field.Field class={className} data-invalid={Boolean(error)}>
	{#if label}
		<Field.Label for={controlId}>
			{label}
			{#if required}<span aria-hidden="true">*</span>{/if}
		</Field.Label>
	{/if}

	{@render children(attributes)}

	{#if description}
		<Field.Description id={descriptionId}>{description}</Field.Description>
	{/if}
	{#if error}
		<Field.Error id={errorId}>{error}</Field.Error>
	{/if}
</Field.Field>
