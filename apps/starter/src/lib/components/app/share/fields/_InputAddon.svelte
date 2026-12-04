<script lang="ts">
	import * as InputGroup from '#lib/components/ui/input-group/index.js';
	import type { LucideIcon } from '@lucide/svelte';
	import type { Snippet } from 'svelte';

	let {
		align,
		text,
		icon: Icon,
		actions
	}: {
		align: 'inline-start' | 'inline-end';
		text?: string;
		icon?: LucideIcon;
		actions?: Snippet;
	} = $props();
</script>

{#if text || Icon || actions}
	<InputGroup.Addon {align}>
		{#if Icon}
			<span class="inline-flex" aria-hidden="true">
				<Icon class="size-4" />
			</span>
		{/if}
		{#if text}<InputGroup.Text>{text}</InputGroup.Text>{/if}
		{@render actions?.()}
	</InputGroup.Addon>
{/if}
