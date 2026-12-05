<script lang="ts">
	import { appConfig } from '#lib/app.config.js';
	import { getAuthContext } from '#lib/auth/auth-context.js';
	import SettingItem from '#lib/components/app/share/settings/SettingItem.svelte';
	import Text from '#lib/components/app/share/typography/Text.svelte';

	const auth = getAuthContext();
	const account = $derived(auth.account);
</script>

<svelte:head>
	<title>Profile · {appConfig.name}</title>
</svelte:head>

{#snippet value(text: string)}
	<span class="max-w-full text-sm wrap-anywhere text-muted-foreground sm:max-w-80 sm:text-end">
		{text}
	</span>
{/snippet}

<main class="mx-auto max-w-3xl space-y-6 px-6 py-10">
	<Text as="h1" variant="h2" class="border-0 pb-0">Profile</Text>
	{#if account}
		{@const role = account.role}
		<div>
			<SettingItem title="Name">
				{#snippet action()}{@render value(account.displayName)}{/snippet}
			</SettingItem>
			{#if account.email}
				<SettingItem title="Email">
					{#snippet action()}{@render value(account.email)}{/snippet}
				</SettingItem>
			{/if}
			{#if role}
				<SettingItem title="Active role">
					{#snippet action()}{@render value(role)}{/snippet}
				</SettingItem>
			{/if}
		</div>
	{:else}
		<Text as="p" variant="muted">Account details are unavailable from Facet. Try again later.</Text>
	{/if}
</main>
