<script lang="ts">
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import FacetSetupPanel from './_FacetSetupPanel.svelte';
	import type { FacetSetup } from './types.js';

	let { setup }: { setup: FacetSetup } = $props();
</script>

<Text variant="muted">Set the Facet URL and OAuth client ID to enable sign-in.</Text>
<FacetSetupPanel {setup} mode="setup" />
