<script lang="ts">
	import Text from '#lib/components/app/share/typography/Text.svelte';

	let { origin }: { origin: string } = $props();
</script>

<Text variant="muted">
	Open the app at <Text as="code" class="break-all">{origin}</Text> to sign in.
</Text>
