<script lang="ts">
	import { onMount } from 'svelte';
	import BlankSidebar from '#lib/components/app/share/layout/BlankSidebar.svelte';
	import SettingsSidebar from '#lib/components/app/settings/settings/navigation/SettingsSidebar.svelte';
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const layout = getLayoutController();

	onMount(() => {
		const releaseLeft = layout.setLeftSidebar(SettingsSidebar, { open: true });
		const releaseRight = layout.setRightSidebar(BlankSidebar, { open: false, showToggle: false });

		return () => {
			releaseLeft();
			releaseRight();
		};
	});
</script>

{@render children()}
