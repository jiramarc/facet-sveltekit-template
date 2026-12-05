<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		SettingsIcon,
		SquareArrowRightExitIcon,
		SunMoonIcon,
		UserRoundIcon
	} from '@lucide/svelte';
	import { getAuthContext } from '#lib/auth/auth-context.js';
	import ModeMenuItems from '#lib/components/app/share/mode-switcher/ModeMenuItems.svelte';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

	let { placement }: { placement: 'rail' | 'topbar' } = $props();

	const auth = getAuthContext();
	const account = $derived(auth.account);

	const initials = $derived(
		account?.displayName
			.split(/\s+/)
			.slice(0, 2)
			.map((name) => Array.from(name)[0])
			.join('')
			.toUpperCase()
	);

	let signOutForm = $state<HTMLFormElement>();
</script>

{#snippet avatar()}
	<Avatar.Root class="size-7" aria-hidden="true">
		<Avatar.Fallback>
			{#if initials}{initials}{:else}<UserRoundIcon class="size-4" />{/if}
		</Avatar.Fallback>
	</Avatar.Root>
{/snippet}

<form bind:this={signOutForm} method="POST" action={resolve('/auth/logout')}></form>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} type="button" variant="ghost" size="icon-lg" aria-label="Account menu">
				{@render avatar()}
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content
		side={placement === 'rail' ? 'right' : 'bottom'}
		align="end"
		class="w-60"
		aria-label="Account menu"
	>
		<DropdownMenu.Group>
			<DropdownMenu.Label class="flex items-center gap-2 p-2">
				{@render avatar()}
				<div class="min-w-0">
					<p class="truncate text-sm font-medium">{account?.displayName ?? 'Facet account'}</p>
					{#if account?.role}
						<p class="truncate text-xs text-muted-foreground">
							{account.role}
						</p>
					{/if}
				</div>
			</DropdownMenu.Label>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Item>
				{#snippet child({ props })}
					<a {...props} href={resolve('/(app)/settings/profile')}>
						<UserRoundIcon aria-hidden="true" />
						Profile
					</a>
				{/snippet}
			</DropdownMenu.Item>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>
					<SunMoonIcon aria-hidden="true" />
					Appearance
				</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent aria-label="Appearance">
					<ModeMenuItems />
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
			<DropdownMenu.Item>
				{#snippet child({ props })}
					<a {...props} href={resolve('/(app)/settings')}>
						<SettingsIcon aria-hidden="true" />
						Settings
					</a>
				{/snippet}
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Item variant="destructive" onSelect={() => signOutForm?.requestSubmit()}>
				<SquareArrowRightExitIcon aria-hidden="true" />
				Sign out
			</DropdownMenu.Item>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
