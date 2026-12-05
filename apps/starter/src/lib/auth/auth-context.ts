import { createContext } from 'svelte';
import type { AccountSummary } from '#lib/account/types.js';

export const [getAuthContext, setAuthContext] = createContext<{
	readonly account: Readonly<AccountSummary> | null;
}>();
