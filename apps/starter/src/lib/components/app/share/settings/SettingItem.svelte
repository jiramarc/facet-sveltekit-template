<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as Item from '#lib/components/ui/item/index.js';

	let {
		title,
		description,
		action
	}: {
		title: string;
		description?: string;
		action: Snippet;
	} = $props();
</script>

<Item.Root
	class="flex-col items-start gap-3 rounded-none border-x-0 border-t-0 border-b-border px-0 py-4 sm:flex-row sm:items-center sm:gap-6"
>
	<Item.Content class="min-w-0">
		<Item.Title><h2 class="text-base">{title}</h2></Item.Title>
		{#if description}
			<Item.Description class="line-clamp-none">{description}</Item.Description>
		{/if}
	</Item.Content>
	<Item.Actions class="min-w-0">{@render action()}</Item.Actions>
</Item.Root>
