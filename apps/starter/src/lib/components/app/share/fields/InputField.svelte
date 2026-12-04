<script lang="ts">
	import * as InputGroup from '#lib/components/ui/input-group/index.js';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import FieldFrame from './_FieldFrame.svelte';
	import InputAddon from './_InputAddon.svelte';
	import type { FieldProps, InputAdornments } from './types.js';

	type Props = FieldProps &
		InputAdornments &
		Omit<HTMLInputAttributes, keyof FieldProps | 'type' | 'value' | 'checked' | 'files'> & {
			type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url';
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
		type = 'text',
		value = $bindable(''),
		prefixText,
		prefixIcon,
		suffixText,
		suffixIcon,
		suffixActions,
		...inputProps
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
		<InputGroup.Root data-disabled={inputProps.disabled}>
			<InputGroup.Input {...inputProps} {...attributes} {required} {type} bind:value />
			<InputAddon align="inline-start" text={prefixText} icon={prefixIcon} />
			<InputAddon align="inline-end" text={suffixText} icon={suffixIcon} actions={suffixActions} />
		</InputGroup.Root>
	{/snippet}
</FieldFrame>
