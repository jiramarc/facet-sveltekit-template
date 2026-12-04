<script lang="ts">
	import { onMount } from 'svelte';
	import SettingsSidebar from '#lib/components/app/settings/settings/navigation/SettingsSidebar.svelte';
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const layout = getLayoutController();

	onMount(() => layout.setLeftSidebar(SettingsSidebar));
</script>

{@render children()}
