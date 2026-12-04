<script lang="ts">
	import FacetSetupPanel from './_FacetSetupPanel.svelte';
	import SignInForm from './_SignInForm.svelte';
	import type { FacetSetup } from './types.js';

	let { returnTo, setup }: { returnTo: string; setup: FacetSetup } = $props();
</script>

<SignInForm {returnTo} />
<FacetSetupPanel {setup} mode="help" />
