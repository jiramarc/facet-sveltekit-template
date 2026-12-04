<script lang="ts">
	import { appConfig } from '#lib/app.config.js';
	import SignInCard from '#lib/components/app/auth/sign-in/cards/SignInCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Sign in · {appConfig.name}</title>
</svelte:head>

<SignInCard state={data.state} />
