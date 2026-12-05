<script lang="ts">
	import { ChevronDownIcon, SunMoonIcon } from '@lucide/svelte';
	import { userPrefersMode } from 'mode-watcher';
	import { appConfig } from '#lib/app.config.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import { modeOptions } from './constants.js';
	import ModeMenuItems from './ModeMenuItems.svelte';

	let { trigger = 'icon' }: { trigger?: 'icon' | 'labeled' } = $props();

	const preference = $derived(userPrefersMode.current ?? appConfig.theme.defaultMode);
	const selectedMode = $derived(modeOptions.find((option) => option.value === preference));
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			{#if trigger === 'labeled' && selectedMode}
				<Button
					{...props}
					type="button"
					variant="outline"
					aria-label={'Change color theme: ' + selectedMode.label}
				>
					<selectedMode.icon aria-hidden="true" />
					{selectedMode.label}
					<ChevronDownIcon aria-hidden="true" class="opacity-60" />
				</Button>
			{:else}
				<Button
					{...props}
					type="button"
					variant="ghost"
					size="icon"
					aria-label="Change color theme"
				>
					<SunMoonIcon aria-hidden="true" />
				</Button>
			{/if}
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<ModeMenuItems />
	</DropdownMenu.Content>
</DropdownMenu.Root>
