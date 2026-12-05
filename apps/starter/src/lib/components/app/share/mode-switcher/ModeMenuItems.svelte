<script lang="ts">
	import { setMode, userPrefersMode } from 'mode-watcher';
	import { appConfig } from '#lib/app.config.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import { modeOptions } from './constants.js';

	const preference = $derived(userPrefersMode.current ?? appConfig.theme.defaultMode);

	function selectMode(value: string) {
		const option = modeOptions.find((item) => item.value === value);
		if (option) setMode(option.value);
	}
</script>

<DropdownMenu.RadioGroup value={preference} onValueChange={selectMode}>
	{#each modeOptions as option (option.value)}
		<DropdownMenu.RadioItem value={option.value} closeOnSelect>
			<option.icon aria-hidden="true" />
			{option.label}
		</DropdownMenu.RadioItem>
	{/each}
</DropdownMenu.RadioGroup>
