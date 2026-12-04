<script lang="ts">
	import { ChevronRightIcon } from '@lucide/svelte';
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import * as CodeBlock from '#lib/components/ui/code-block/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import type { FacetSetup } from './types.js';

	let { setup, mode }: { setup: FacetSetup; mode: 'setup' | 'help' | 'retry' } = $props();

	const exampleEnv = $derived(
		[
			'APP_ORIGIN=' + setup.appOrigin,
			'FACET_URL=https://your-facet-host',
			'FACET_CLIENT_ID=your-client-id'
		].join('\n')
	);
</script>

<Collapsible.Root class="border-t pt-4" open={mode !== 'help'}>
	<Collapsible.Trigger
		type="button"
		class="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm text-start text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
	>
		Facet setup and callback settings
		<ChevronRightIcon
			aria-hidden="true"
			class="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-90"
		/>
	</Collapsible.Trigger>

	<Collapsible.Content class="mt-4 space-y-3">
		<Text variant="muted">
			{#if mode === 'setup'}
				In Facet, go to <strong>Configure → Apps</strong> and register a web app you host. <br />
			{:else}
				Open your app registration in Facet under <strong>Configure → Apps</strong>. <br />
			{/if}
			Use these values in <strong>Origins and Redirects</strong>.
		</Text>

		<dl class="grid gap-x-4 gap-y-1 rounded-md bg-muted p-3 text-sm sm:grid-cols-[auto_1fr]">
			<dt class="font-medium">Redirect domains</dt>
			<dd><Text as="code" class="bg-transparent p-0 break-all">{setup.appOrigin}</Text></dd>
			<dt class="font-medium">Redirect path</dt>
			<dd><Text as="code" class="bg-transparent p-0 break-all">{setup.redirectPath}</Text></dd>
			<dt class="font-medium">Allowed origins</dt>
			<dd><Text as="code" class="bg-transparent p-0 break-all">{setup.appOrigin}</Text></dd>
			<dt class="font-medium">Full redirect URI</dt>
			<dd><Text as="code" class="bg-transparent p-0 break-all">{setup.redirectUri}</Text></dd>
		</dl>

		{#if mode === 'setup'}
			<Text variant="muted">
				Grant read access to a published doctype your Facet role can read, publish the app, and copy
				its client ID. Copy <code>apps/starter/.env.example</code> to
				<code>apps/starter/.env</code> and enter your values.
			</Text>
			<CodeBlock.Root size="sm">
				<CodeBlock.Header>
					<CodeBlock.Title>apps/starter/.env</CodeBlock.Title>
					<CodeBlock.Actions>
						<CodeBlock.CopyButton value={exampleEnv} />
					</CodeBlock.Actions>
				</CodeBlock.Header>
				<CodeBlock.Content code={exampleEnv} wrap />
			</CodeBlock.Root>
			<Text variant="muted">
				Restart the starter. For a local Facet certificate, trust its CA in your browser and set
				<code>NODE_EXTRA_CA_CERTS</code> to the CA certificate path when starting the app.
			</Text>
		{:else}
			<Text variant="muted">Save any changes in Facet, then start a fresh sign-in attempt.</Text>
		{/if}
	</Collapsible.Content>
</Collapsible.Root>
