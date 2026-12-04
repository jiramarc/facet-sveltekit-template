<script lang="ts">
	import { appConfig } from '#lib/app.config.js';
	import ModeSwitcher from '#lib/components/app/share/mode-switcher/ModeSwitcher.svelte';
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import SettingItem from '#lib/components/app/share/settings/SettingItem.svelte';
</script>

<svelte:head>
	<title>Appearance · {appConfig.name}</title>
</svelte:head>

<main class="mx-auto max-w-3xl space-y-6 px-6 py-10">
	<Text as="h1" variant="h2" class="border-0 pb-0">Appearance</Text>
	<SettingItem title="Color mode" description="Choose light, dark, or follow your system setting.">
		{#snippet action()}
			<ModeSwitcher trigger="labeled" />
		{/snippet}
	</SettingItem>
</main>
