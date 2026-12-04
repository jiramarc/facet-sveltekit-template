<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import ReadyContent from './_ReadyContent.svelte';
	import RetryContent from './_RetryContent.svelte';
	import SetupContent from './_SetupContent.svelte';
	import WrongOriginContent from './_WrongOriginContent.svelte';
	import { appConfig } from '#lib/app.config.js';
	import type { SignInState } from './types.js';

	let { state }: { state: SignInState } = $props();
</script>

<Card.Root class="w-full max-w-lg [--card-spacing:--spacing(6)]">
	<Card.Header>
		<Card.Title>
			<Text as="h1" variant="h3">Sign in to {appConfig.name}</Text>
		</Card.Title>
	</Card.Header>
	<Card.Content class="space-y-5">
		{#if state.kind === 'wrong-origin'}
			<WrongOriginContent origin={state.preferredOrigin} />
		{:else if state.kind === 'setup'}
			<SetupContent setup={state.setup} />
		{:else if state.kind === 'retry'}
			<RetryContent setup={state.setup} returnTo={state.returnTo} />
		{:else}
			<ReadyContent setup={state.setup} returnTo={state.returnTo} />
		{/if}
	</Card.Content>
</Card.Root>
