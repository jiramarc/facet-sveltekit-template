<script lang="ts">
	import { SquareArrowRightExitIcon } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { appConfig } from '#lib/app.config.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import Text from '#lib/components/app/share/typography/Text.svelte';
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
