<script lang="ts">
	import { onMount } from 'svelte';
	import { SquareArrowRightExitIcon } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { appConfig } from '#lib/app.config.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import DefaultLeftSidebar from '#lib/components/app/share/layout/DefaultLeftSidebar.svelte';
	import DefaultRightSidebar from '#lib/components/app/share/layout/DefaultRightSidebar.svelte';
	import { getLayoutController } from '#lib/states/layout/layout.controller.svelte.js';
	import Text from '#lib/components/app/share/typography/Text.svelte';

	const layout = getLayoutController();

	onMount(() => {
		const releaseLeft = layout.setLeftSidebar(DefaultLeftSidebar, { open: true, showToggle: true });
		const releaseRight = layout.setRightSidebar(DefaultRightSidebar, {
			open: false,
			showToggle: true
		});

		return () => {
			releaseLeft();
			releaseRight();
		};
	});
</script>

<svelte:head>
	<title>{appConfig.name}</title>
</svelte:head>

<main class="mx-auto max-w-3xl px-6 py-16">
	<Card.Root>
		<Card.Header>
			<Card.Title>
				<Text as="h1" variant="h2" class="border-0 pb-0">{appConfig.name}</Text>
			</Card.Title>
		</Card.Header>
		<Card.Footer>
			<form method="POST" action={resolve('/auth/logout')}>
				<Button type="submit" variant="outline">
					<SquareArrowRightExitIcon />
					Sign out
				</Button>
			</form>
		</Card.Footer>
	</Card.Root>
</main>
