<script lang="ts">
	import AppShell from '#lib/components/app/share/layout/AppShell.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<AppShell {children} />
