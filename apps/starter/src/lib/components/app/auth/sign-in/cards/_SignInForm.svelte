<script lang="ts">
	import { resolve } from '$app/paths';
	import { SquareArrowRightEnterIcon } from '@lucide/svelte';
	import { Button } from '#lib/components/ui/button/index.js';

	let { returnTo }: { returnTo: string } = $props();
</script>

<form method="GET" action={resolve('/auth/login')}>
	<input name="returnTo" type="hidden" value={returnTo} />
	<Button type="submit">
		<SquareArrowRightEnterIcon />
		Sign in with Facet
	</Button>
</form>
