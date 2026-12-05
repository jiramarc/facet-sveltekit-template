<script lang="ts">
	import AuthProvider from '#lib/components/app/share/auth/AuthProvider.svelte';
	import AppShell from '#lib/components/app/share/layout/AppShell.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<AuthProvider account={data.account}>
	<AppShell {children} />
</AuthProvider>
