<script lang="ts">
	import { onMount } from 'svelte';
	import { appConfig } from '#lib/app.config.js';
	import ModeSwitcher from '#lib/components/app/share/mode-switcher/ModeSwitcher.svelte';
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import * as Card from '#lib/components/ui/card/index.js';
	import ThemeDetailsSidebar from '#lib/components/app/settings/settings/navigation/ThemeDetailsSidebar.svelte';
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';

	const layout = getLayoutController();
	onMount(() => layout.setRightSidebar(ThemeDetailsSidebar));
</script>

<svelte:head>
	<title>Appearance · {appConfig.name}</title>
</svelte:head>

<main class="mx-auto max-w-3xl space-y-6 px-6 py-10">
	<Text as="h1" variant="h2" class="border-0 pb-0">Appearance</Text>
	<Card.Root>
		<Card.Content class="flex items-center justify-between gap-4">
			<Text as="h2" variant="large">Color theme</Text>
			<ModeSwitcher />
		</Card.Content>
	</Card.Root>
</main>
