<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { AccountSummary } from '#lib/account/types.js';
	import { setAuthContext } from '#lib/auth/auth-context.js';

	let { account, children }: { account: AccountSummary | null; children: Snippet } = $props();

	setAuthContext({
		get account() {
			return account;
		}
	});
</script>

{@render children()}
