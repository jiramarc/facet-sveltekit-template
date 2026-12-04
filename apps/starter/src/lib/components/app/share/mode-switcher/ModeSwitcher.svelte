<script lang="ts">
	import { SunMoonIcon } from '@lucide/svelte';
	import { setMode, userPrefersMode } from 'mode-watcher';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import { modeOptions } from './constants.js';

	function selectMode(value: string) {
		const option = modeOptions.find((item) => item.value === value);
		if (option) setMode(option.value);
	}
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				type="button"
				variant="outline"
				size="icon"
				aria-label="Change color theme"
			>
				<SunMoonIcon aria-hidden="true" />
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.RadioGroup value={userPrefersMode.current} onValueChange={selectMode}>
			{#each modeOptions as option (option.value)}
				<DropdownMenu.RadioItem value={option.value} closeOnSelect>
					<option.icon aria-hidden="true" />
					{option.label}
				</DropdownMenu.RadioItem>
			{/each}
		</DropdownMenu.RadioGroup>
	</DropdownMenu.Content>
</DropdownMenu.Root>
