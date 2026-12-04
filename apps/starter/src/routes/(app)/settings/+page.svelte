<script lang="ts">
	import { resolve } from '$app/paths';
	import { appConfig } from '#lib/app.config.js';
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>Settings · {appConfig.name}</title>
</svelte:head>

<main class="mx-auto max-w-3xl space-y-6 px-6 py-10">
	<Text as="h1" variant="h2" class="border-0 pb-0">Settings</Text>
	<Card.Root>
		<Card.Header>
			<Card.Title><Text as="h2" variant="large">App information</Text></Card.Title>
		</Card.Header>
		<Card.Content class="space-y-2">
			<Text as="p" variant="large">{appConfig.name}</Text>
			<Text variant="muted">{appConfig.description}</Text>
			<Button variant="link" class="h-auto p-0" href={appConfig.links.github}>
				GitHub repository
			</Button>
		</Card.Content>
	</Card.Root>
	<a
		class="inline-flex text-sm font-medium underline underline-offset-4"
		href={resolve('/(app)/settings/appearance')}
	>
		Appearance settings
	</a>
</main>
