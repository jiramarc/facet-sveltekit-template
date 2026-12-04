<script lang="ts">
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import NavigationButton from './NavigationButton.svelte';
	import { allNavigation } from './navigation.js';
</script>

<nav aria-label="All routes" class="grid gap-0.5">
	<Text as="p" class="mb-2 text-xs font-semibold text-muted-foreground uppercase">All routes</Text>

	{#each allNavigation as item (item.id)}
		<NavigationButton {item} />
	{/each}
</nav>
