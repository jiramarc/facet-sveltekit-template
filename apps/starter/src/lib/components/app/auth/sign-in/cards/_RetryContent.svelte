<script lang="ts">
	import Text from '#lib/components/app/share/typography/Text.svelte';
	import FacetSetupPanel from './_FacetSetupPanel.svelte';
	import SignInForm from './_SignInForm.svelte';
	import type { FacetSetup } from './types.js';

	let { returnTo, setup }: { returnTo: string; setup: FacetSetup } = $props();
</script>

<Text role="alert" variant="small" class="leading-normal text-destructive">
	Facet couldn't complete sign-in. Check the callback settings, then try again.
</Text>
<SignInForm {returnTo} />
<FacetSetupPanel {setup} mode="retry" />
