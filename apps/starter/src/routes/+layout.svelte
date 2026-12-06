<script lang="ts">
	import './layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import { appConfig } from '#lib/app.config.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import {
		ViewportController,
		setViewportController
	} from '#lib/states/viewport/viewport.controller.svelte.js';
	import { asset, resolve } from '$app/paths';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	setViewportController(new ViewportController());
</script>

<svelte:head>
	<link rel="icon" href={asset('icons/app-192.png')} type="image/png" />
	<link rel="apple-touch-icon" href={asset('icons/app-192.png')} />
	<link rel="manifest" href={resolve('/manifest.webmanifest')} />
	<meta name="theme-color" content={appConfig.pwa.themeColor} />
	<meta name="application-name" content={appConfig.name} />
	<meta name="description" content={appConfig.description} />
</svelte:head>

<ModeWatcher defaultMode={appConfig.theme.defaultMode} />

<Tooltip.Provider>
	{@render children()}
</Tooltip.Provider>
