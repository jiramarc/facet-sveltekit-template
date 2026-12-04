<script lang="ts">
	import './layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import { appConfig } from '#lib/app.config.js';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="application-name" content={appConfig.name} />
	<meta name="description" content={appConfig.description} />
</svelte:head>

<ModeWatcher defaultMode={appConfig.theme.defaultMode} />

{@render children()}
