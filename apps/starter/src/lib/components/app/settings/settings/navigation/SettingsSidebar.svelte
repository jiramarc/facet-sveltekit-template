<script lang="ts">
	import { SearchIcon } from '@lucide/svelte';
	import { settingsGroupNavigation } from '#lib/components/app/share/layout/navigation.js';
	import NavigationButton from '#lib/components/app/share/layout/NavigationButton.svelte';
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import InputField from '#lib/components/app/share/fields/InputField.svelte';

	let search = $state('');
	const query = $derived(search.trim().toLowerCase());
	const filteredGroups = $derived(
		Object.entries(settingsGroupNavigation)
			.map(([groupKey, group]) => {
				const items = Object.entries(group).filter(
					([, item]) =>
						item.label.toLowerCase().includes(query) || item.route.toLowerCase().includes(query)
				);
				return [groupKey, items] as const;
			})
			.filter(([, items]) => items.length > 0)
	);
</script>

<nav aria-label="Settings navigation" class="grid gap-4">
	<Text as="h4">Settings</Text>

	<InputField prefixIcon={SearchIcon} placeholder="Search" bind:value={search} />

	<div class="grid gap-2">
		{#each filteredGroups as [groupKey, items] (groupKey)}
			<Text as="span" class="text-sm text-muted-foreground capitalize">{groupKey}</Text>

			<div class="grid">
				{#each items as [itemKey, item] (itemKey)}
					<NavigationButton {item} />
				{/each}
			</div>
		{:else}
			<Text as="small" class="text-muted-foreground">No results found.</Text>
		{/each}
	</div>
</nav>
