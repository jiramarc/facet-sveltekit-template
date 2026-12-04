<script lang="ts">
	import { mode, userPrefersMode } from 'mode-watcher';
	import { modeOptions } from '#lib/components/app/share/mode-switcher/constants.js';
	import Text from '#lib/components/app/share/typography/Text.svelte';

	const preference = $derived(
		modeOptions.find((option) => option.value === userPrefersMode.current)?.label
	);
	const activeMode = $derived(modeOptions.find((option) => option.value === mode.current)?.label);
</script>

<Text as="h2" variant="large">Theme details</Text>
<dl class="mt-4 grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 text-sm">
	<dt class="text-muted-foreground">Preference</dt>
	<dd class="font-medium">{preference}</dd>
	<dt class="text-muted-foreground">Active mode</dt>
	<dd class="font-medium">{activeMode}</dd>
</dl>
