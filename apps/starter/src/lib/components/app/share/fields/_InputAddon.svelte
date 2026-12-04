<script lang="ts">
	import * as InputGroup from '#lib/components/ui/input-group/index.js';
	import type { Snippet } from 'svelte';

	let {
		align,
		text,
		icon,
		actions
	}: {
		align: 'inline-start' | 'inline-end';
		text?: string;
		icon?: Snippet;
		actions?: Snippet;
	} = $props();
</script>

{#if text || icon || actions}
	<InputGroup.Addon {align}>
		{#if icon}
			<span class="inline-flex" aria-hidden="true">{@render icon()}</span>
		{/if}
		{#if text}<InputGroup.Text>{text}</InputGroup.Text>{/if}
		{@render actions?.()}
	</InputGroup.Addon>
{/if}
